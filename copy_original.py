import os
import re
import shutil

source_dir = "/Users/deogratiaspatinvoh/.gemini/antigravity/brain/908e9db0-0c60-4430-8faa-217b8bb676b0/"
dest_dir = "src/assets/exercises/"

for filename in os.listdir(source_dir):
    if filename.endswith(".png"):
        match = re.match(r"(.*?)_\d+\.png$", filename)
        if match:
            base_name = match.group(1) + ".png"
            input_path = os.path.join(source_dir, filename)
            output_path = os.path.join(dest_dir, base_name)
            
            try:
                shutil.copy2(input_path, output_path)
                print(f"Restored original {base_name}")
            except Exception as e:
                print(f"Error on {filename}: {e}")

print("Done restoring white background images!")
