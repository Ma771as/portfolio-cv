import json
import os
import shutil
from jinja2 import Environment, FileSystemLoader

with open("cv_data.json") as f:
    cv_data = json.load(f)

env = Environment(loader=FileSystemLoader("templates"))   
template = env.get_template("GUI/index.html.j2")                
text = template.render(**cv_data)           

os.makedirs("dist/GUI-CV", exist_ok=True)
with open("dist/GUI-CV/index.html", "w", encoding="utf-8") as f:
    f.write(text)

shutil.copytree("static/gui-cv", "dist/GUI-CV", dirs_exist_ok=True)
