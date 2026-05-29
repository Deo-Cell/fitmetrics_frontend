import os
import re
from rembg import remove

source_dir = "/Users/deogratiaspatinvoh/.gemini/antigravity/brain/908e9db0-0c60-4430-8faa-217b8bb676b0/"
dest_dir = "src/assets/exercises/"

for filename in os.listdir(source_dir):
    if filename.endswith(".png"):
        # Extract base name without timestamp (e.g. pompes_12345.png -> pompes.png)
        match = re.match(r"(.*?)_\d+\.png$", filename)
        if match:
            base_name = match.group(1) + ".png"
            input_path = os.path.join(source_dir, filename)
            output_path = os.path.join(dest_dir, base_name)
            
            print(f"Processing {filename} -> {output_path}")
            try:
                with open(input_path, 'rb') as i:
                    input_data = i.read()
                    output_data = remove(input_data)
                with open(output_path, 'wb') as o:
                    o.write(output_data)
            except Exception as e:
                print(f"Error processing {filename}: {e}")
