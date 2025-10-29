export default function Behavior() {
  const behaviors = [
    {
      title: "Hiểu Hành Vi Mèo",
      points: [
        "Mèo dùng vòi để ghi dấu lãnh thổ",
        "Cào móng là hành vi tự nhiên",
        "Mèo cần không gian riêng tư",
        "Ngủ 12-16 giờ mỗi ngày là bình thường",
      ],
    },
    {
      title: "Xây Dựng Mối Quan Hệ",
      points: [
        "Tôn trọng ranh giới của mèo",
        "Chơi đều đặn mỗi ngày",
        "Sử dụng giọng nói nhẹ nhàng",
        "Thưởng cho hành vi tốt",
      ],
    },
    {
      title: "Giải Quyết Vấn Đề Hành Vi",
      points: [
        "Cào ngoài hộp cát: cần hộp cát sạch hơn",
        "Cắn & cào: cần nhiều đồ chơi hơn",
        "Sợ hãi: tạo không gian an toàn",
        "Tấn công: có thể do sợ hãi hoặc đau",
      ],
    },
  ]

  return (
    <section id="behavior" className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">Hành Vi & Tâm Lý Mèo</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Hiểu rõ hơn về cách mèo suy nghĩ và cảm xúc
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {behaviors.map((behavior, index) => (
            <div key={index} className="bg-card rounded-xl p-8 border border-accent/20">
              <h3 className="text-xl font-semibold text-primary mb-6">{behavior.title}</h3>
              <ul className="space-y-3">
                {behavior.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-accent font-bold mt-1">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
