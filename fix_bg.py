import os
import re
import math
from PIL import Image

source_dir = "/Users/deogratiaspatinvoh/.gemini/antigravity/brain/908e9db0-0c60-4430-8faa-217b8bb676b0/"
dest_dir = "src/assets/exercises/"

for filename in os.listdir(source_dir):
    if filename.endswith(".png"):
        match = re.match(r"(.*?)_\d+\.png$", filename)
        if match:
            base_name = match.group(1) + ".png"
            input_path = os.path.join(source_dir, filename)
            output_path = os.path.join(dest_dir, base_name)
            
            print(f"Fixing {base_name}...")
            try:
                img = Image.open(input_path).convert("RGBA")
                width, height = img.size
                pixels = img.load()
                
                for y in range(height):
                    for x in range(width):
                        r, g, b, a = pixels[x, y]
                        
                        # Calculate distance to pure white
                        dist = math.sqrt((255-r)**2 + (255-g)**2 + (255-b)**2)
                        
                        if dist < 25:
                            # Pure white or very close: fully transparent
                            pixels[x, y] = (255, 255, 255, 0)
                        elif dist < 70:
                            # Transition zone: partial transparency for anti-aliasing
                            alpha = int(((dist - 25) / 45) * 255)
                            pixels[x, y] = (r, g, b, alpha)
                            
                img.save(output_path, "PNG")
            except Exception as e:
                print(f"Error on {filename}: {e}")

print("Done fixing backgrounds!")
