# 📸 Assets Folder

## How to Add Your Photos

1. **Copy your photos here** - Add JPG, PNG, or other image files to this folder

2. **Import in YesPage.jsx**:
   ```javascript
   import photo1 from '../assets/your-photo-name.jpg';
   import photo2 from '../assets/another-photo.jpg';
   ```

3. **Use in the component**:
   Replace the placeholder section (around line 100 in YesPage.jsx) with:
   
   ```jsx
   <div className="photos-gallery">
     <img src={photo1} alt="Our memory" className="gallery-photo" />
     <img src={photo2} alt="Together" className="gallery-photo" />
   </div>
   ```

4. **Add CSS styling** (in YesPage.css):
   ```css
   .photos-gallery {
     display: grid;
     grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
     gap: 1rem;
     margin: 2rem 0;
   }
   
   .gallery-photo {
     width: 100%;
     height: 300px;
     object-fit: cover;
     border-radius: 15px;
     box-shadow: 0 10px 30px rgba(255, 107, 157, 0.2);
     transition: transform 0.3s ease;
   }
   
   .gallery-photo:hover {
     transform: scale(1.05);
   }
   ```

## Example Photo Names
- `us-together.jpg`
- `first-date.jpg`
- `happy-moment.png`
- `sunset-pic.jpg`

## Recommended Photo Sizes
- **Aspect Ratio**: 4:3 or 16:9 works best
- **Resolution**: At least 1200px wide for quality
- **File Size**: Keep under 2MB each for fast loading
- **Format**: JPG for photos, PNG for graphics

## Pro Tips 💡
- Use photos with good lighting
- Crop to remove unnecessary parts
- Choose photos that tell your story
- Mix close-ups and wider shots
- Consider chronological order

---

Happy customizing! 💕
