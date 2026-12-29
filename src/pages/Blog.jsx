import { API_BASE_URL } from '../config';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_BASE_URL + 'api/blogs.php')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success') {
          setBlogs(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching blogs:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6]">
        <div className="w-10 h-10 border-3 border-[#1E50A2] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#111827]">
      {/* Airy Header Section */}
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 bg-white border-b border-[#E5E1D8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3">
          <span className="text-[#1E50A2] font-bold uppercase tracking-[0.25em] text-[10px] block">
            Our Journal
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#111827]">
            The Longevity Journal
          </h1>
          <p className="text-[#525E70] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Evidence-led monographs, cellular science briefings, and practical protocols for sustained healthspan.
          </p>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {blogs.length === 0 ? (
            <div className="text-center text-[#64748B] font-medium text-sm py-20 bg-white rounded-3xl border border-[#DCE5F2]">
              No articles published yet. Check back soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {blogs.map((blog) => {
                let images = [];
                try {
                  images = JSON.parse(blog.images);
                } catch {
                  // ignore malformed JSON
                }
                const firstImg =
                  images && images.length > 0
                    ? `${API_BASE_URL}admin/${images[0]}`
                    : 'https://placehold.co/600x400/eef3fa/1e50a2?text=Journal';

                return (
                  <Link
                    to={`/blog/${blog.id}`}
                    key={blog.id}
                    className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-[#DCE5F2] hover:border-[#1E50A2]/40 shadow-2xs hover:shadow-xl hover:shadow-[#1E50A2]/8 transition-all duration-300 no-underline"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF3FA]">
                      <img
                        src={firstImg}
                        alt={blog.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider text-[#111827]">
                        {new Date(blog.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                    </div>
                    <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-4">
                      <div className="space-y-2.5">
                        <h2 className="text-xl font-semibold text-[#111827] leading-snug group-hover:text-[#1E50A2] transition-colors line-clamp-2">
                          {blog.title}
                        </h2>
                        <p className="text-[#525E70] text-sm leading-relaxed line-clamp-3">
                          {blog.excerpt}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-2 text-[#1E50A2] font-semibold text-xs uppercase tracking-wider pt-2">
                        <span>Read Article</span>
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
