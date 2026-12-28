import WidgetKit
import SwiftUI

// "Pandu's word of the day": a home-screen widget for Sajilo Nepali (iPhone and iPad).
// The app writes the next 7 days of words into the shared App Group (see native/pandu-widget);
// the widget shows today's one and moves on by itself at midnight, even if the app isn't opened.
// Tapping the widget opens the app. Setup steps: docs/WIDGET-1.7.md

struct WordDay: Codable { let d: String; let ne: String; let rom: String; let en: String }
struct WordPack: Codable { let days: [WordDay] }

struct WordEntry: TimelineEntry { let date: Date; let word: WordDay }

private let fallback = WordDay(d: "", ne: "नमस्ते", rom: "namaste", en: "Hello")

private func dayKey(_ date: Date) -> String {
    let f = DateFormatter(); f.calendar = Calendar(identifier: .gregorian); f.locale = Locale(identifier: "en_US_POSIX")
    f.dateFormat = "yyyy-MM-dd"; return f.string(from: date)
}

private func loadDays() -> [WordDay] {
    guard let json = UserDefaults(suiteName: "group.app.sajilonepali")?.string(forKey: "wotd"),
          let data = json.data(using: .utf8),
          let pack = try? JSONDecoder().decode(WordPack.self, from: data) else { return [] }
    return pack.days
}

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> WordEntry { WordEntry(date: Date(), word: fallback) }

    func getSnapshot(in context: Context, completion: @escaping (WordEntry) -> Void) {
        let days = loadDays(), key = dayKey(Date())
        completion(WordEntry(date: Date(), word: days.first(where: { $0.d == key }) ?? days.last ?? fallback))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<WordEntry>) -> Void) {
        let days = loadDays(), cal = Calendar.current, start = cal.startOfDay(for: Date())
        var entries: [WordEntry] = []
        for i in 0..<7 {
            guard let day = cal.date(byAdding: .day, value: i, to: start) else { continue }
            let key = dayKey(day)
            let word = days.first(where: { $0.d == key }) ?? (i == 0 ? (days.last ?? fallback) : nil)
            if let w = word { entries.append(WordEntry(date: i == 0 ? Date() : day, word: w)) }
        }
        if entries.isEmpty { entries = [WordEntry(date: Date(), word: fallback)] }
        completion(Timeline(entries: entries, policy: .atEnd))
    }
}

private let ink = Color(red: 31/255, green: 42/255, blue: 68/255)
private let blue = Color(red: 29/255, green: 79/255, blue: 158/255)
private let cream = Color(red: 1.0, green: 248/255, blue: 234/255)

struct PanduWidgetView: View {
    @Environment(\.widgetFamily) var family
    let entry: WordEntry

    var words: some View {
        VStack(alignment: family == .systemSmall ? .center : .leading, spacing: 3) {
            Text("PANDU'S WORD").font(.system(size: 10, weight: .heavy, design: .rounded)).foregroundColor(Color(red: 200/255, green: 64/255, blue: 47/255))
            Text(entry.word.ne).font(.system(size: family == .systemSmall ? 30 : 36, weight: .bold)).foregroundColor(ink).minimumScaleFactor(0.5).lineLimit(1)
            Text(entry.word.rom).font(.system(size: 13, weight: .bold, design: .rounded)).foregroundColor(blue)
                .padding(.horizontal, 8).padding(.vertical, 2).background(Capsule().fill(Color(red: 234/255, green: 242/255, blue: 1.0)))
            Text(entry.word.en).font(.system(size: 14, weight: .semibold, design: .rounded)).foregroundColor(ink.opacity(0.8)).lineLimit(1).minimumScaleFactor(0.7)
        }
    }

    var body: some View {
        Group {
            if family == .systemSmall {
                VStack(spacing: 4) {
                    Image("PanduWave").resizable().scaledToFit().frame(height: 44)
                    words
                }
            } else {
                HStack(spacing: 14) {
                    Image("PanduWave").resizable().scaledToFit().frame(width: 92)
                    words
                    Spacer(minLength: 0)
                }
            }
        }
        .padding(family == .systemSmall ? 8 : 14)
        .modifier(WidgetBackground())
    }
}

struct WidgetBackground: ViewModifier {
    func body(content: Content) -> some View {
        if #available(iOS 17.0, *) {
            content.containerBackground(for: .widget) { cream }
        } else {
            content.background(cream)
        }
    }
}

@main
struct PanduWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "PanduWidget", provider: Provider()) { entry in
            PanduWidgetView(entry: entry)
        }
        .configurationDisplayName("Pandu's word of the day")
        .description("A new Nepali word every day, with how to say it.")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}
