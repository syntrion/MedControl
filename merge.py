import re

visual_path = 'medcontrol_v3(visual).html'
v3_path = 'medcontrol_v3.html'
out_path = 'medcontrol_MVP.html'

with open(visual_path, 'r', encoding='utf-8') as f:
    visual_content = f.read()

with open(v3_path, 'r', encoding='utf-8') as f:
    v3_content = f.read()

# Extract the script section from v3_path
# The logic usually lives inside <script type="text/babel"> up to </script> just before </body>
# We can use regex to find it safely
v3_matches = list(re.finditer(r'<script type=\"text/babel\">.*?</script>', v3_content, re.DOTALL))
if v3_matches:
    # Get the last matching script which contains the React code
    v3_script = v3_matches[-1].group(0)
else:
    print('Failed to find babel script in v3')
    exit(1)

# Now find the script in visual_content to replace
vis_matches = list(re.finditer(r'<script type=\"text/babel\">.*?</script>', visual_content, re.DOTALL))
if vis_matches:
    vis_script_match = vis_matches[-1]
    
    # Replace it
    merged_content = visual_content[:vis_script_match.start()] + v3_script + visual_content[vis_script_match.end():]
    
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(merged_content)
    print('Merge successful! Result written to ' + out_path)
else:
    print('Failed to find babel script in visual')
    exit(1)
