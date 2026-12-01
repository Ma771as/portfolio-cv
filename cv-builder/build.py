import json
import os
import shutil
from jinja2 import Environment, FileSystemLoader

with open("cv_data.json") as f:
    cv_data = json.load(f)

env = Environment(loader=FileSystemLoader("templates"))  

template_gui = env.get_template("GUI/index.html.j2")                
text_gui = template_gui.render(**cv_data) 


os.makedirs("dist/GUI-CV", exist_ok=True)
with open("dist/GUI-CV/index.html", "w", encoding="utf-8") as f:
    f.write(text_gui)

shutil.copytree("static/gui-cv", "dist/GUI-CV", dirs_exist_ok=True)


template_cli = env.get_template("CLI/commands.js.j2")                
text_cli = template_cli.render(**cv_data)

os.makedirs("dist/CLI-CV", exist_ok=True)
with open("dist/CLI-CV/commands.js", "w", encoding="utf-8") as f:
    f.write(text_cli)

shutil.copytree("static/cli-cv", "dist/CLI-CV", dirs_exist_ok=True)
