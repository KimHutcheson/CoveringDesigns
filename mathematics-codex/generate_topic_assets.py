from pathlib import Path
import json
root=Path(__file__).parent
m=json.loads((root/'manifest.json').read_text())
nodes=m['nodes']
for i,node in enumerate(nodes):
    identifier=node['id']
    section=node['path'][1] if len(node['path'])>1 else 'Mathematics'
    color={'Pure Mathematics':'#74d4d0','Applied Mathematics':'#e5bd85','History And Education':'#aeb8ee'}.get(section,'#74d4d0')
    folder=root/'assets'/'topics'/f'{i//250:02d}'
    folder.mkdir(parents=True,exist_ok=True)
    stem=Path(node['file']).stem
    metadata={'id':identifier,'number':i+1,'title':node['name'],'section':section,'depth':len(node['path']),'previous':nodes[i-1]['file'] if i else None,'next':nodes[i+1]['file'] if i+1<len(nodes) else None}
    (folder/(stem+'.css')).write_text(f'body[data-node="{identifier}"]{{--topic-accent:{color};--topic-depth:{len(node["path"])};}}\n')
    (folder/(stem+'.js')).write_text('window.registerCodexTopic?.('+json.dumps(metadata,ensure_ascii=False,separators=(',',':'))+');\n')
print(f'{len(nodes)} topic-specific CSS and JS pairs generated.')
