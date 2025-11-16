'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X, ChevronDown, Instagram, Twitter, Dribbble } from 'lucide-react';

// 模拟项目数据（无图片）
const projects = [
  {
    id: 1,
    title: "Nexus 品牌重塑",
    category: "品牌设计"
  },
  {
    id: 2,
    title: "Flow 移动应用",
    category: "UI/UX"
  },
  {
    id: 3,
    title: "Terra 网站重构",
    category: "前端开发"
  },
  {
    id: 4,
    title: "Pulse 营销活动",
    category: "数字营销"
  }
];

// 团队成员数据（无图片）
const team = [
  {
    name: "林思远",
    role: "创意总监"
  },
  {
    name: "陈雨菲",
    role: "UI 设计师"
  },
  {
    name: "王梓轩",
    role: "前端开发"
  }
];

export default function CreativeStudio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // 监听滚动事件，用于导航栏样式变化
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 overflow-x-hidden">
      {/* 导航栏 */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="#" className="text-2xl font-bold tracking-tight">
            STUDIO<span className="text-indigo-600">.</span>
          </Link>
          
          {/* 桌面导航 */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#work" className="text-sm font-medium hover:text-indigo-600 transition-colors">作品</Link>
            <Link href="#about" className="text-sm font-medium hover:text-indigo-600 transition-colors">关于</Link>
            <Link href="#services" className="text-sm font-medium hover:text-indigo-600 transition-colors">服务</Link>
            <Link href="#contact" className="text-sm font-medium hover:text-indigo-600 transition-colors">联系</Link>
            <Link 
              href="#contact" 
              className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition-all transform hover:scale-105"
            >
              开始合作
            </Link>
          </nav>
          
          {/* 移动端菜单按钮 */}
          <button 
            className="md:hidden text-neutral-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "关闭菜单" : "打开菜单"}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* 移动端导航菜单 */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg py-6 px-4 flex flex-col space-y-4 animate-in slide-in-from-top">
            <Link 
              href="#work" 
              className="text-base font-medium py-2 border-b border-neutral-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              作品
            </Link>
            <Link 
              href="#about" 
              className="text-base font-medium py-2 border-b border-neutral-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              关于
            </Link>
            <Link 
              href="#services" 
              className="text-base font-medium py-2 border-b border-neutral-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              服务
            </Link>
            <Link 
              href="#contact" 
              className="text-base font-medium py-2 border-b border-neutral-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              联系
            </Link>
            <Link 
              href="#contact" 
              className="bg-indigo-600 text-white px-5 py-3 rounded-full text-center text-sm font-medium hover:bg-indigo-700 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              开始合作
            </Link>
          </div>
        )}
      </header>

      <main>
        {/* 英雄区域 */}
        <section 
          ref={heroRef}
          className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-700"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.15),transparent_40%),radial-gradient(circle_at_70%_60%,rgba(255,255,255,0.1),transparent_40%)]"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
                用创意塑造<br />令人难忘的体验
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
                我们是一家专注于品牌设计、UI/UX 和前端开发的创意工作室，为您打造独特且有影响力的数字产品。
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                <Link 
                  href="#work" 
                  className="bg-white text-indigo-700 px-8 py-4 rounded-full text-base font-medium hover:bg-neutral-100 transition-all transform hover:scale-105 w-full sm:w-auto"
                >
                  查看我们的作品
                </Link>
                <Link 
                  href="#contact" 
                  className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full text-base font-medium hover:bg-white/20 transition-all w-full sm:w-auto"
                >
                  联系我们
                </Link>
              </div>
            </div>
          </div>
          
          {/* 滚动指示器 */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/80 animate-bounce">
            <span className="text-sm mb-2">向下滚动</span>
            <ChevronDown size={20} />
          </div>
        </section>

        {/* 作品展示区 */}
        <section id="work" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">精选作品</h2>
              <p className="text-neutral-600 text-lg">我们为各行业客户打造的创意解决方案，每一个项目都凝聚了我们的思考与匠心。</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div 
                  key={project.id}
                  className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br from-neutral-50 to-neutral-100 p-8 border border-neutral-100"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="absolute top-4 right-4 w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-2xl group-hover:scale-110 transition-transform">
                    {String.fromCharCode(65 + index)}
                  </div>
                  <div className="relative z-10">
                    <span className="text-sm font-medium text-indigo-600 mb-2 block">{project.category}</span>
                    <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-indigo-600 transition-colors">{project.title}</h3>
                    <p className="text-neutral-600 mb-6">我们为客户提供了全方位的创意解决方案，帮助他们实现业务目标并提升品牌影响力。</p>
                    <Link 
                      href="#" 
                      className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-700 group-hover:translate-x-1 transition-transform"
                    >
                      查看详情 <ArrowRight size={16} className="ml-2" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link 
                href="#" 
                className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-700 transition-colors"
              >
                查看全部作品 <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>
        </section>

        {/* 关于我们 */}
        <section id="about" className="py-24 bg-neutral-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-12">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">✨</div>
                    <h3 className="text-2xl font-bold mb-2">创意无限</h3>
                    <p className="text-indigo-100">我们用设计改变世界</p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                  <p className="text-2xl font-bold text-indigo-600">5+</p>
                  <p className="text-neutral-600">年行业经验</p>
                </div>
              </div>
              
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">关于我们的工作室</h2>
                <p className="text-neutral-600 text-lg mb-6">
                  成立于2018年，我们是一支由设计师、开发者和策略师组成的创意团队。我们相信好的设计不仅要美观，更要解决问题，为用户创造价值。
                </p>
                <p className="text-neutral-600 text-lg mb-8">
                  多年来，我们与各行业客户合作，从初创公司到知名企业，帮助他们在数字世界中脱颖而出。我们的工作方式注重协作、创新和细节，确保每一个项目都能超出客户期望。
                </p>
                
                <div className="grid grid-cols-3 gap-6 mb-8">
                  {team.map((member, index) => (
                    <div key={member.name} className="text-center bg-white p-6 rounded-xl shadow-sm">
                      <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xl font-bold mx-auto mb-3">
                        {member.name.charAt(0)}
                      </div>
                      <h3 className="font-medium">{member.name}</h3>
                      <p className="text-sm text-neutral-500">{member.role}</p>
                    </div>
                  ))}
                </div>
                
                <Link 
                  href="#contact" 
                  className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-full text-base font-medium hover:bg-indigo-700 transition-all transform hover:scale-105"
                >
                  加入我们
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 服务介绍 */}
        <section id="services" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">我们的服务</h2>
              <p className="text-neutral-600 text-lg">提供全方位的创意解决方案，满足您在数字时代的各种需求。</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "品牌设计",
                  description: "打造独特且有辨识度的品牌形象，包括标志设计、视觉识别系统和品牌策略。",
                  icon: "🎨"
                },
                {
                  title: "UI/UX 设计",
                  description: "设计直观且引人入胜的用户界面和体验，为网站和应用创造流畅的交互。",
                  icon: "🖌️"
                },
                {
                  title: "前端开发",
                  description: "将设计转化为高质量的代码，构建响应式、高性能的网站和Web应用。",
                  icon: "💻"
                }
              ].map((service, index) => (
                <div 
                  key={service.title}
                  className="bg-neutral-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300 border border-neutral-100 group"
                >
                  <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-neutral-600 mb-6">{service.description}</p>
                  <Link 
                    href="#contact" 
                    className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-700 transition-colors group-hover:translate-x-1 transition-transform"
                  >
                    了解更多 <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 联系区域 */}
        <section id="contact" className="py-24 bg-indigo-600 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">准备好开始您的项目了吗？</h2>
                <p className="text-indigo-100 text-lg max-w-2xl mx-auto">
                  无论您是需要全新的品牌设计，还是想升级现有网站，我们都能为您提供专业的解决方案。
                </p>
              </div>
              
              <div className="bg-white text-neutral-900 rounded-2xl p-8 md:p-10 shadow-2xl">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1">姓名</label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        placeholder="您的姓名"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">邮箱</label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        placeholder="您的邮箱地址"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="project" className="block text-sm font-medium text-neutral-700 mb-1">项目描述</label>
                    <textarea
                      id="project"
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                      placeholder="请简单描述您的项目需求..."
                    ></textarea>
                  </div>
                  
                  <div className="text-center">
                    <button
                      type="submit"
                      className="bg-indigo-600 text-white px-8 py-4 rounded-full text-base font-medium hover:bg-indigo-700 transition-all transform hover:scale-105 w-full md:w-auto"
                    >
                      发送消息
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer className="bg-neutral-900 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <Link href="#" className="text-2xl font-bold tracking-tight mb-4 block">
                STUDIO<span className="text-indigo-400">.</span>
              </Link>
              <p className="text-neutral-400 max-w-md">
                我们致力于通过创意设计和技术创新，为品牌打造独特的数字体验，助力业务增长。
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">快速链接</h3>
              <ul className="space-y-2">
                <li><Link href="#work" className="text-neutral-400 hover:text-white transition-colors">作品</Link></li>
                <li><Link href="#about" className="text-neutral-400 hover:text-white transition-colors">关于</Link></li>
                <li><Link href="#services" className="text-neutral-400 hover:text-white transition-colors">服务</Link></li>
                <li><Link href="#contact" className="text-neutral-400 hover:text-white transition-colors">联系</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">联系我们</h3>
              <p className="text-neutral-400 mb-4">info@studioweb.com</p>
              <div className="flex space-x-4">
                <Link href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Instagram">
                  <Instagram size={20} />
                </Link>
                <Link href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Twitter">
                  <Twitter size={20} />
                </Link>
                <Link href="#" className="text-neutral-400 hover:text-white transition-colors" aria-label="Dribbble">
                  <Dribbble size={20} />
                </Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-neutral-800 pt-8 text-center text-neutral-500 text-sm">
            <p>&copy; {new Date().getFullYear()} STUDIO. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}