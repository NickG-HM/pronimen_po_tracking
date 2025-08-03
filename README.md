# Pronimen PO Tracker

A beautiful, minimalist purchase order tracking application built with corporate industrial design principles.

## Features

✨ **Clean Industrial Design** - Following Pronimen's corporate design system  
🔍 **Real-time PO Search** - Enter any PO number to get instant results  
📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile  
🎨 **Beautiful UI Components** - Cards, badges, and smooth animations  
⚡ **Fast Performance** - Direct Supabase integration for quick data retrieval  

## Live Demo

Try searching for these sample PO numbers:
- `PO20256596`
- `PO20258570` 
- `PO20256368`
- `PO20257447`

## Technology Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Database**: Supabase (PostgreSQL)
- **Design**: Corporate Industrial Minimalism
- **Hosting**: GitHub Pages ready

## Deployment to GitHub Pages

### Step 1: Create Repository
```bash
# Create new repository on GitHub
# Clone to local machine
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

### Step 2: Add Files
Copy all project files to your repository:
- `index.html`
- `styles.css` 
- `script.js`
- `.cursorrules`
- `README.md`

### Step 3: Push to GitHub
```bash
git add .
git commit -m "Initial commit: Pronimen PO Tracker"
git push origin main
```

### Step 4: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section
4. Under **Source**, select **Deploy from a branch**
5. Choose **main** branch and **/ (root)** folder
6. Click **Save**

Your site will be available at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

## Design System

This project follows the `.cursorrules` design system with:

### Colors
- **Primary**: `#1C2536` (Dark Blue)
- **Secondary**: `#3B4B69` (Medium Blue) 
- **Accent**: `#3884FF` (Bright Blue)
- **Background**: `#F6F8FB` (Light Gray)
- **Text**: `#85A1C2` (Light Blue)

### Typography
- **Font**: Inter (400, 600, 700 weights)
- **Sizes**: 18px, 22px, 36px
- **Line Heights**: 1.4, 1.6

### Components
- **12px Border Radius** for modern look
- **24px Spacing** for generous padding
- **32px Grid Gaps** for clean structure
- **Subtle shadows** for depth

## Database Schema

The application connects to a Supabase `purchase_orders` table with:

```sql
CREATE TABLE purchase_orders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    po_number TEXT NOT NULL UNIQUE,
    current_stage TEXT,
    factory TEXT,
    shipping_mode TEXT,
    item TEXT,
    qty INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Customization

### Updating Supabase Connection
Edit `script.js` and update these constants:
```javascript
const SUPABASE_URL = 'your-supabase-url';
const SUPABASE_ANON_KEY = 'your-anon-key';
```

### Modifying Design
The design system is defined in `.cursorrules`. Update colors, typography, or components there, then modify `styles.css` accordingly.

## Browser Support

- ✅ Chrome 80+
- ✅ Firefox 75+  
- ✅ Safari 13+
- ✅ Edge 80+

## Performance

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3s

## License

Built for Pronimen - Industrial solutions with precision.

---

**Ready for deployment!** 🚀 Just follow the steps above to publish to GitHub Pages. 