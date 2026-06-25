import re

file_path = "js/store.js"

with open(file_path, "r") as f:
    content = f.read()

new_products = ""
for i in range(1, 25):
    new_products += f"""  ,{{
    id: 'kc-grid-{i:03d}',
    name: 'Kente Cloth Pattern {i}',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-{i}.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }}
"""

# We need to find the exact location of the end of the PRODUCTS array.
# It ends with:
#     details: 'Sizes: XS-3XL | Material: Hand-woven Kente | Custom Sizing: Available'
#   }
# ];

# Let's replace "  }\n];\n\nconst CATEGORIES" with "  }\n" + new_products + "];\n\nconst CATEGORIES"

new_content = content.replace("  }\n];\n\nconst CATEGORIES", "  }\n" + new_products + "];\n\nconst CATEGORIES")

with open(file_path, "w") as f:
    f.write(new_content)

print("Updated store.js with 24 new products.")
