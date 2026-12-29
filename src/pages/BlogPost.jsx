import { API_BASE_URL } from '../config';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BlogPost = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    fetch(`${API_BASE_URL}api/blogs.php?id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success') {
          setBlog(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching blog:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6]">
        <div className="w-10 h-10 border-3 border-[#1E50A2] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen pt-32 text-center bg-[#FAF9F6] px-6">
        <h2 className="text-3xl font-semibold text-[#111827]">Article Not Found</h2>
        <Link
          to="/blog"
          className="mt-6 inline-block bg-[#1E50A2] text-white px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#163C7D] transition-colors no-underline"
        >
          Return to Journal
        </Link>
      </div>
    );
  }

  let images = [];
  try {
    images = JSON.parse(blog.images) || [];
  } catch {
    // ignore malformed JSON
  }

  const imageUrls = images.map((img) => `${API_BASE_URL}admin/${img}`);

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#111827]">
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-14 bg-white border-b border-[#E5E1D8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#64748B] hover:text-[#1E50A2] transition-colors no-underline"
          >
            <ArrowLeft size={14} />
            <span>Back to Journal</span>
          </Link>
          <p className="text-[#1E50A2] font-bold uppercase tracking-[0.2em] text-[10px]">
            {new Date(blog.created_at).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#111827] leading-tight">
            {blog.title}
          </h1>
          <p className="text-base sm:text-lg text-[#525E70] leading-relaxed max-w-2xl mx-auto">
            {blog.excerpt}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {imageUrls.length > 0 && (
            <div className="mb-12 space-y-4">
              <div className="rounded-3xl overflow-hidden bg-white border border-[#DCE5F2] shadow-sm">
                <img
                  src={imageUrls[activeImage]}
                  alt={blog.title}
                  className="w-full max-h-[65vh] object-cover"
                />
              </div>

              {imageUrls.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                  {imageUrls.map((url, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                        activeImage === idx
                          ? 'border-[#1E50A2] shadow-sm'
                          : 'border-[#DCE5F2] opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <article className="bg-white rounded-3xl border border-[#DCE5F2] p-7 sm:p-12 space-y-5 shadow-2xs">
            {blog.content.split('\n').map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-[17px] leading-[1.85] text-[#374151]"
              >
                {paragraph}
              </p>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
