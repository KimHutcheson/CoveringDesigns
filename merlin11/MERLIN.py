#!/usr/bin/env python3
"""MERLIN 11: standard-library CLI engine. Reads merlin.ini beside this file.
Run python MERLIN.py --help for usage. No live prize or historical draw feed.
"""
import argparse
import configparser
import itertools
import math
import random
import time
from collections import Counter
from fractions import Fraction
from pathlib import Path

HERE = Path(__file__).resolve().parent
GAMES = ("lotto", "powerball", "strike")
def load_config(path=HERE / "merlin.ini"):
    cfg = configparser.ConfigParser(interpolation=None)
    if not cfg.read(path, encoding="utf-8"):
        raise FileNotFoundError(path)
    g = cfg["game"]; n, k, bonus, pb, s = (g.getint(x) for x in ("n","k","bonus","powerball","strike"))
    if not (1 <= n <= 12 and n + bonus <= k <= 99 and bonus in (0,1) and 0 <= pb <= 99 and 0 <= s <= n):
        raise ValueError("Invalid game dimensions")
    rules = {}; pay = {}; costs = {}
    for t in GAMES:
        raw = cfg["rules"][t].strip()
        if (t=="strike" and not s) or (t=="powerball" and not pb): raw=""
        rules[t] = [tuple(x.strip().split(",")) for x in raw.split(";")] if raw else []
        rules[t] = [(int(x[0]), None if t=="strike" else x[1]) for x in rules[t]]
        for i,(m,b) in enumerate(rules[t]):
            if not (1 <= m <= s if t=="strike" else 0 <= m <= n and b in ("*","0","1")): raise ValueError("Invalid division")
            if any(m==m2 and (t=="strike" or b==b2 or "*" in (b,b2)) for m2,b2 in rules[t][:i]): raise ValueError("Overlapping divisions")
        pay[t] = [float(x) for x in cfg["payouts"][t].split(",") if x.strip()]
        costs[t] = cfg["costs"].getfloat(t)
        if len(pay[t]) < len(rules[t]) or any(not math.isfinite(x) or x<0 for x in [costs[t],*pay[t]]): raise ValueError("Invalid costs/payouts")
    return cfg,n,k,bonus,pb,s,rules,pay,costs

def choose(a,b):
    return math.comb(a,b) if 0 <= b <= a else 0

def probability(n,k,bonus,pb,s,rule,game):
    m,b=rule
    if game=="strike":
        numerator = choose(s,m)*sum((-1)**j*choose(s-m,j)*math.perm(k-m-j,s-m-j) for j in range(s-m+1))
        return Fraction(numerator,math.perm(k,s))
    numerator=choose(n,m)*choose(k-n,n-m); denominator=choose(k,n)
    if bonus:
        numerator*=k-n if b=="*" else n-m if b=="1" else max(0,k-2*n+m)
        denominator*=k-n
    elif b=="1": numerator=0
    if game=="powerball": denominator*=pb
    return Fraction(numerator,denominator)

def quick_pick(n,k,pb,s,rng):
    a = rng.sample(range(1,k+1),n)
    return tuple(sorted(a)),rng.randint(1,pb) if pb else 0,tuple(a[:s])

def parse_line(line,n,k,pb,s):
    fields = line.strip().split("|")
    def nums(x): return tuple(map(int,x.replace(","," ").split()))
    a = nums(fields[0])
    if len(a)!=n or len(set(a))!=n or any(not 1<=x<=k for x in a): raise ValueError("Invalid main numbers")
    p = int(fields[1].strip()) if pb and len(fields)>1 and fields[1].strip() else 0
    if not 0<=p<=pb: raise ValueError("Invalid Powerball")
    j=2 if pb else 1
    st=nums(fields[j]) if len(fields)>j and fields[j].strip() else a[:s]
    if len(st)!=s or len(set(st))!=s or any(not 1<=x<=k for x in st): raise ValueError("Invalid Strike")
    return tuple(sorted(a)),p,st

def ticket_text(t,pb,s):
    a,p,st=t
    return " ".join(f"{x:02d}" for x in a)+(f" | {p:02d}" if pb else "")+(" | "+" ".join(f"{x:02d}" for x in st) if s else "")

def evaluate(t,raw,bonus,pb,rules,play_pb,play_strike):
    a,p,st=t; m=len(set(a).intersection(raw)); b=str(int(bonus in a))
    exact=sum(x==y for x,y in zip(st,raw))
    for game in GAMES:
        if game=="powerball" and (not play_pb or p!=pb or not p): continue
        if game=="strike" and not play_strike: continue
        for i,(wanted,b_req) in enumerate(rules[game]):
            if (exact==wanted if game=="strike" else (wanted==m and (b_req=="*" or b_req==b))):
                yield game,i
                break

def simulate(tickets,control,params,draws,start,seed,play_pb,play_strike,update):
    cfg,n,k,bonus,pb,s,rules,pay,costs=params
    counters=[Counter(),Counter()]; prizes=[0.,0.]; hitdraws=[0,0]
    rng=random.Random(seed); stamp=time.monotonic()
    for d in range(draws):
        raw=rng.sample(range(1,k+1),n+bonus); b=raw.pop() if bonus else 0
        p=rng.randint(1,pb) if pb else 0
        for j,ts in enumerate((tickets,control)):
            hits=0
            for t in ts:
                for game,i in evaluate(t,raw,b,p,rules,play_pb,play_strike):
                    counters[j][game,i]+=1; prizes[j]+=pay[game][i]; hits+=1
            hitdraws[j]+=bool(hits)
        if time.monotonic()-stamp>=update or d+1==draws:
            print(f"Draw {start+d:,} | {d+1:,}/{draws:,} | raw {' '.join(f'{v:02d}' for v in raw)} | B {b:02d} | PB {p:02d}",end="\r",flush=True)
            stamp=time.monotonic()
    print()
    cost=costs["lotto"]+play_pb*costs["powerball"]+play_strike*costs["strike"]
    for game in GAMES:
        print(game.upper())
        for i,_ in enumerate(rules[game]):
            print(f"  Division {i+1}: A {counters[0][game,i]:,} | B {counters[1][game,i]:,}")
    for j,ts in enumerate((tickets,control)):
        if not ts: continue
        spent=cost*len(ts)*draws
        print(f"Set {'AB'[j]}: spent NZD {spent:,.2f}; won {prizes[j]:,.2f}; net {prizes[j]-spent:,.2f}; winning draws {hitdraws[j]:,}")

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--ini",type=Path,default=HERE/"merlin.ini")
    p.add_argument("--tickets",type=Path,help="Text, one ticket per line: main | PB | Strike")
    p.add_argument("--quick-picks",type=int,default=4)
    p.add_argument("--wheel",type=int,nargs="+",help="Generate a full wheel from the given base numbers")
    p.add_argument("--draws",type=int)
    p.add_argument("--start",type=int)
    p.add_argument("--seed",type=int)
    p.add_argument("--odds",action="store_true")
    a=p.parse_args(); params=load_config(a.ini);cfg,n,k,bonus,pb,s,rules,pay,costs=params
    if a.odds:
        for game in GAMES:
            for i,r in enumerate(rules[game],1):
                q=probability(n,k,bonus,pb,s,r,game);print(f"{game} D{i}: {q}  ({float(q):.{cfg['probabilities'].getint('precision')}g})")
        return
    sim=cfg["simulation"]; seed=a.seed if a.seed is not None else sim.getint("seed"); rng=random.Random(seed^0xBEEF)
    if a.tickets: tickets=[parse_line(l,n,k,pb,s) for l in a.tickets.read_text(encoding="utf-8").splitlines() if l.strip()]
    elif a.wheel:
        if len(set(a.wheel))!=len(a.wheel) or len(a.wheel)<n or any(not 1<=x<=k for x in a.wheel) or choose(len(a.wheel),n)>50000: p.error("Invalid or oversized wheel")
        tickets=[(t,rng.randint(1,pb) if pb else 0,tuple(rng.sample(t,s))) for t in itertools.combinations(sorted(a.wheel),n)]
    else:
        if not 1<=a.quick_picks<=50000: p.error("Quick Picks must be 1 to 50000")
        tickets=[quick_pick(n,k,pb,s,rng) for _ in range(a.quick_picks)]
    draws=a.draws if a.draws is not None else sim.getint("draws"); start=a.start if a.start is not None else sim.getint("start_draw")
    play_pb=bool(pb and sim.getboolean("play_powerball")); play_strike=bool(s and sim.getboolean("play_strike"))
    if not 1<=draws<=10000000 or start<1 or not tickets or (play_pb and any(not t[1] for t in tickets)): p.error("Invalid draw count, starting draw or ticket set")
    control=[quick_pick(n,k,pb,s,rng) for _ in tickets] if sim.getboolean("compare") else []
    print(f"{cfg['game']['profile']} | {len(tickets):,} lines | seed {seed}")
    simulate(tickets,control,params,draws,start,seed,play_pb,play_strike,sim.getint("update_ms")/1000)

if __name__=="__main__": main()
