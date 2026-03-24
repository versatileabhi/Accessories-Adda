import re
import json
import sys

def slugify(text):
    text = text.lower()
    text = re.sub(r'[^a-z0-9]+', '-', text)
    return text.strip('-')

html_content = sys.stdin.read()

sections = re.findall(r'<section id="(.*?)" class="section.*?">(.*?)</section>', html_content, re.DOTALL)

all_products = []

for section_id, section_content in sections:
    # Get category name from section title
    category_match = re.search(r'<div class="section-title">(.*?)</div>', section_content)
    category = category_match.group(1) if category_match else section_id.capitalize()
    
    # Identify cards - they end with </div>\s*</div> (body and footer closing)
    cards = re.findall(r'<div class="card">(.*?)</div>\s*</div>\s*</div>', section_content, re.DOTALL)
    
    for i, card in enumerate(cards):
        brand_match = re.search(r'<div class="card-brand">(.*?)</div>', card)
        brand = brand_match.group(1) if brand_match else "Unknown"
        
        name_match = re.search(r'<div class="card-name">(.*?)</div>', card)
        name = name_match.group(1) if name_match else "Product"
        
        desc_match = re.search(r'<div class="card-desc">(.*?)</div>', card)
        description = desc_match.group(1) if desc_match else ""
        
        img_match = re.search(r'<img src="(.*?)"', card)
        image = img_match.group(1) if img_match else ""
        
        price_match = re.search(r'<div class="price-value">₹(.*?)</div>', card)
        price_str = price_match.group(1).replace(',', '').replace(';', '') if price_match else "0"
        try:
            price = int(price_str)
        except:
            price = 0
            
        rating_match = re.search(r'<span class="rating-num">(.*?)</span>', card)
        rating = float(rating_match.group(1)) if rating_match else 4.0
        
        slug = slugify(name)
        
        all_products.append({
            "name": name,
            "slug": f"{slug}-{i+1}",
            "brand": brand,
            "category": category,
            "subCategory": category.split(' ')[0], 
            "price": price,
            "originalPrice": int(price * 1.2) if price > 0 else 0,
            "currency": "INR",
            "stock": 100,
            "sku": f"SKU-{section_id.upper()[:3]}-{i+1:02d}",
            "ratings": rating,
            "numReviews": 1000 + (i * 100),
            "description": description,
            "images": [image],
            "isActive": True,
            "createdAt": "2026-02-22T22:08:00",
            "updatedAt": "2026-02-22T22:08:00"
        })

print(json.dumps(all_products, indent=4))
