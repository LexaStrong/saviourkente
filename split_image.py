import os
from PIL import Image

def split_image():
    input_path = "/home/demiurge/.gemini/antigravity-ide/brain/d222e6a8-841a-4a0b-b1da-b703fb7f5492/media__1782360916931.jpg"
    output_dir = "/home/demiurge/Desktop/Projects 101.2/kente/assets"
    
    img = Image.open(input_path)
    width, height = img.size
    
    # 4 columns, 6 rows
    cols = 4
    rows = 6
    
    tile_w = width // cols
    tile_h = height // rows
    
    count = 1
    for r in range(rows):
        for c in range(cols):
            left = c * tile_w
            upper = r * tile_h
            right = left + tile_w
            lower = upper + tile_h
            
            tile = img.crop((left, upper, right, lower))
            # Just to be safe, crop out any white borders if necessary?
            # Or just save directly.
            output_path = os.path.join(output_dir, f"product-grid-{count}.jpg")
            tile.save(output_path, "JPEG", quality=90)
            print(f"Saved {output_path}")
            count += 1

if __name__ == "__main__":
    split_image()
