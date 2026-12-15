import { Link } from "react-router-dom";

const categories = [
  {
    name: "Smartphones",
    slug: "smartphones",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  },
  {
    name: "Mobile Accessories",
    slug: "mobile-accessories",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    name: "Laptops",
    slug: "laptops",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
  {
    name: "Tablets",
    slug: "tablets",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
  },
  {
    name: "Men's Watches",
    slug: "mens-watches",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    name: "Women's Watches",
    slug: "womens-watches",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
  },
  {
    name: "Sunglasses",
    slug: "sunglasses",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
  },
  {
    name: "Fragrances",
    slug: "fragrances",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
  },
];

const CategoryList = () => {
  return (
    <section className="bg-[#F8F7F4] px-5 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A47C4F]">Explore Categories</p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#242424] md:text-4xl"> Shop by Category</h2>
          <p className="mt-3 text-sm text-gray-500">Find the perfect products for your everyday lifestyle.</p>  
          
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug} to={`/shop?category=${category.slug}`} className="group overflow-hidden rounded-xl bg-[#EEE9E0]">
   
              <div className="h-40 overflow-hidden sm:h-52">
                <img src={category.image} alt={category.name}className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
 
    
              </div>
              <div className="flex items-center justify-between p-4">
                <h3 className="text-sm font-semibold text-[#242424]">{category.name} </h3>
                <span className="text-[#A47C4F] transition group-hover:translate-x-1">→</span>
                
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryList;