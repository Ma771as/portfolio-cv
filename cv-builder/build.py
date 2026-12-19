import json
import os
import shutil
from jinja2 import Environment, FileSystemLoader

os.chdir(os.path.dirname(os.path.abspath(__file__)))

with open("cv_data.json") as f:
    cv_data = json.load(f)

env = Environment(loader=FileSystemLoader("templates"))  

def build_site(template_name, output_folder, output_file, static_folder):
    template = env.get_template(template_name)                
    text = template.render(**cv_data) 


    os.makedirs(output_folder, exist_ok=True)
    with open(f"{output_folder}/{output_file}", "w", encoding="utf-8") as f:
        f.write(text)

    shutil.copytree(static_folder, output_folder, dirs_exist_ok=True)


shutil.rmtree("dist", ignore_errors=True)

build_site("GUI/index.html.j2", "dist/GUI-CV", "index.html", "static/gui-cv")
build_site("CLI/commands.js.j2", "dist/CLI-CV", "commands.js", "static/cli-cv")