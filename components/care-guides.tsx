export default function CareGuides() {
  const guides = [
    {
      icon: "🏠",
      title: "Chuẩn Bị Nhà Cửa",
      description: "Tạo một môi trường an toàn và thoải mái cho mèo của bạn với những vật dụng cần thiết.",
    },
    {
      icon: "🧹",
      title: "Vệ Sinh & Tắm Rửa",
      description: "Hướng dẫn cách tắm rửa, chải lông và vệ sinh cho mèo một cách an toàn.",
    },
    {
      icon: "✂️",
      title: "Cắt Móng & Chải Lông",
      description: "Kỹ thuật cắt móng và chải lông đúng cách để mèo luôn sạch sẽ và khỏe mạnh.",
    },
    {
      icon: "🎮",
      title: "Chơi & Vận Động",
      description: "Các trò chơi và hoạt động giúp mèo vận động và phát triển kỹ năng tự nhiên.",
    },
    {
      icon: "🛏️",
      title: "Nơi Ở & Giường Ngủ",
      description: "Lựa chọn giường ngủ, cây cào và không gian riêng tư cho mèo.",
    },
    {
      icon: "🚽",
      title: "Hộp Cát & Vệ Sinh",
      description: "Hướng dẫn chọn và vệ sinh hộp cát để mèo luôn sạch sẽ.",
    },
  ]

  return (
    <section id="care" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">Hướng Dẫn Chăm Sóc Cơ Bản</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Những kiến thức cơ bản mà mọi chủ mèo mới cần biết
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {guides.map((guide, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 border border-primary/10 hover:border-primary/30 hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">{guide.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{guide.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{guide.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
