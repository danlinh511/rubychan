export default function Health() {
  const healthTips = [
    {
      icon: "💉",
      title: "Tiêm Chủng",
      description: "Mèo cần tiêm chủng định kỳ để phòng ngừa bệnh. Tham khảo bác sĩ thú y về lịch tiêm.",
    },
    {
      icon: "🦷",
      title: "Chăm Sóc Răng",
      description: "Vệ sinh răng miệng định kỳ giúp phòng ngừa bệnh nha chu và các vấn đề sức khỏe khác.",
    },
    {
      icon: "🔍",
      title: "Kiểm Tra Sức Khỏe",
      description: "Đưa mèo đi khám sức khỏe định kỳ mỗi năm để phát hiện sớm các bệnh.",
    },
    {
      icon: "🪲",
      title: "Phòng Chống Ký Sinh",
      description: "Sử dụng thuốc phòng chống ký sinh trùng theo hướng dẫn của bác sĩ thú y.",
    },
    {
      icon: "⚖️",
      title: "Kiểm Soát Cân Nặng",
      description: "Duy trì cân nặng lý tưởng để mèo khỏe mạnh và tránh các bệnh liên quan béo phì.",
    },
    {
      icon: "🏥",
      title: "Khám Bác Sĩ Thú Y",
      description: "Tìm một bác sĩ thú y đáng tin cậy và duy trì mối quan hệ lâu dài.",
    },
  ]

  return (
    <section id="health" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">Sức Khỏe & Phòng Chống Bệnh</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Những biện pháp quan trọng để giữ mèo của bạn luôn khỏe mạnh
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {healthTips.map((tip, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 border border-accent/20 hover:border-accent/50 transition"
            >
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{tip.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
