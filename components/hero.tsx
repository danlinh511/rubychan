export default function Hero() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Chào Mừng Bạn Đến Với Thế Giới Chăm Sóc Mèo
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Hướng dẫn toàn diện cho những người chưa có kinh nghiệm nuôi mèo. Tìm hiểu cách chăm sóc, dinh dưỡng, sức
              khỏe và hành vi của mèo yêu của bạn.
            </p>
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition">
              Bắt Đầu Ngay
            </button>
          </div>
          <div className="text-center">
            <div className="text-8xl animate-bounce">🐱</div>
            <p className="text-muted-foreground mt-4">Mèo của bạn xứng đáng được chăm sóc tốt nhất</p>
          </div>
        </div>
      </div>
    </section>
  )
}
