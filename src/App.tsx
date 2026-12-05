import {useState} from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";


function App() {
    const [searchQuery, setSearchQuery] = useState("");
    const [cartCount] = useState(6);
    const [wishlistCount] = useState(2);

  return (
    <>
       <div className="min-h-screen bg-[#fffcf7] text-slate-900" dir="rtl">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
      />
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        {searchQuery && (
          <p className="mb-4 text-sm text-slate-600">
            نتایج جست‌وجو برای: <span className="font-bold text-indigo-600">{searchQuery}</span>
          </p>
        )}

        {/* لیست و گرید محصولات در قدم بعدی اینجا قرار می‌گیرد */}
      </main>
    </div>


    </>
  )}

export default App;
