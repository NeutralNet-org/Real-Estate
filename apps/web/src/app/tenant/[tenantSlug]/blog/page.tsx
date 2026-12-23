import React from 'react';
import { Calendar, Clock, BookOpen } from 'lucide-react';
import { mockTenants, mockBlogs } from '@/lib/mockData';

export default function BlogPage({ params }: { params: { tenantSlug: string } }) {
  const slug = params.tenantSlug;
  const tenant = mockTenants[slug] || mockTenants.demo;
  const blogs = mockBlogs[slug] || mockBlogs.demo;

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Header */}
        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight">Articles & Real Estate Insights</h1>
          <p className="text-muted-foreground max-w-xl">
            Educational resources, market updates, and buying guides compiled by the agent team at {tenant.companyName}.
          </p>
        </div>

        {/* Blog Post List */}
        {blogs.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8">
            {blogs.map((post) => (
              <div 
                key={post.id} 
                className="group rounded-2xl border border-border/40 overflow-hidden bg-card hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="h-64 w-full overflow-hidden relative">
                  <img 
                    src={post.coverImage} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-primary" />
                        <span>{post.date}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-primary" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-extrabold text-xl line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/40 text-sm font-semibold text-primary flex items-center gap-1 cursor-pointer">
                    <span>Read Article</span>
                    <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center border border-dashed border-border/60 rounded-2xl space-y-4 max-w-md mx-auto">
            <BookOpen className="h-10 w-10 text-muted-foreground/60 mx-auto" />
            <h3 className="font-bold text-lg">No Articles Available Yet</h3>
            <p className="text-sm text-muted-foreground">
              Our agent team has not published any insights for this branch yet. Check back soon for buying and renting guidelines.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
