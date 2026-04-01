import WidgetKit
import SwiftUI

// MARK: - Shared Data Model
struct SocraticEntry: TimelineEntry {
    let date: Date
    let quote: String
    let author: String
}

// MARK: - Data Provider (reads from App Group shared UserDefaults)
struct SocraticProvider: TimelineProvider {

    /// The App Group ID must match what's set in Xcode > Signing & Capabilities
    /// for BOTH the App target AND this Widget Extension target.
    let appGroupID = "group.com.socratic.app"
    let defaults: UserDefaults?

    init() {
        defaults = UserDefaults(suiteName: "group.com.socratic.app")
    }

    func placeholder(in context: Context) -> SocraticEntry {
        SocraticEntry(
            date: Date(),
            quote: "The unexamined life is not worth living.",
            author: "Socrates"
        )
    }

    func getSnapshot(in context: Context, completion: @escaping (SocraticEntry) -> Void) {
        completion(currentEntry())
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<SocraticEntry>) -> Void) {
        let entry = currentEntry()
        // Refresh once per day at midnight
        let midnight = Calendar.current.startOfDay(for: Date().addingTimeInterval(86400))
        let timeline = Timeline(entries: [entry], policy: .after(midnight))
        completion(timeline)
    }

    private func currentEntry() -> SocraticEntry {
        let quote = defaults?.string(forKey: "widget_quote") ?? "The unexamined life is not worth living."
        let author = defaults?.string(forKey: "widget_author") ?? "Socrates"
        return SocraticEntry(date: Date(), quote: quote, author: author)
    }
}

// MARK: - Widget Views

struct SocraticWidgetSmallView: View {
    let entry: SocraticEntry

    var body: some View {
        ZStack {
            Color(red: 0.976, green: 0.976, blue: 0.969) // #F9F9F7
            VStack(alignment: .leading, spacing: 6) {
                Text("✦")
                    .font(.caption2)
                    .foregroundColor(Color(red: 0.776, green: 0.671, blue: 0.482)) // gold
                    .padding(.bottom, 2)
                Text(entry.quote)
                    .font(.system(size: 11, weight: .medium, design: .serif))
                    .foregroundColor(Color(red: 0.133, green: 0.133, blue: 0.133))
                    .lineLimit(5)
                    .fixedSize(horizontal: false, vertical: false)
                Spacer()
                Text("— \(entry.author)")
                    .font(.system(size: 9, weight: .semibold))
                    .foregroundColor(Color(red: 0.776, green: 0.671, blue: 0.482))
                    .tracking(1)
            }
            .padding(12)
        }
    }
}

struct SocraticWidgetMediumView: View {
    let entry: SocraticEntry

    var body: some View {
        ZStack {
            Color(red: 0.976, green: 0.976, blue: 0.969)
            HStack(alignment: .top, spacing: 14) {
                Rectangle()
                    .frame(width: 2)
                    .foregroundColor(Color(red: 0.776, green: 0.671, blue: 0.482))
                VStack(alignment: .leading, spacing: 8) {
                    Text(entry.quote)
                        .font(.system(size: 13, weight: .medium, design: .serif))
                        .foregroundColor(Color(red: 0.133, green: 0.133, blue: 0.133))
                        .lineLimit(4)
                    Text("— \(entry.author)".uppercased())
                        .font(.system(size: 9, weight: .bold))
                        .foregroundColor(Color(red: 0.776, green: 0.671, blue: 0.482))
                        .tracking(2)
                }
                Spacer()
            }
            .padding(16)
        }
    }
}

struct SocraticWidgetLargeView: View {
    let entry: SocraticEntry

    var body: some View {
        ZStack {
            // Background gradient
            LinearGradient(
                colors: [
                    Color(red: 0.976, green: 0.976, blue: 0.969),
                    Color(red: 0.957, green: 0.949, blue: 0.933)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
            VStack(spacing: 0) {
                Spacer()
                Text("✦  SOCRATIC  ✦")
                    .font(.system(size: 9, weight: .bold))
                    .tracking(4)
                    .foregroundColor(Color(red: 0.776, green: 0.671, blue: 0.482))
                    .padding(.bottom, 20)
                Text(""")
                    .font(.system(size: 60, weight: .thin, design: .serif))
                    .foregroundColor(Color(red: 0.776, green: 0.671, blue: 0.482))
                    .offset(y: 20)
                Text(entry.quote)
                    .font(.system(size: 15, weight: .medium, design: .serif))
                    .foregroundColor(Color(red: 0.133, green: 0.133, blue: 0.133))
                    .multilineTextAlignment(.center)
                    .lineSpacing(4)
                    .padding(.horizontal, 20)
                Spacer()
                Text("— \(entry.author)".uppercased())
                    .font(.system(size: 9, weight: .bold))
                    .tracking(3)
                    .foregroundColor(Color(red: 0.776, green: 0.671, blue: 0.482))
                    .padding(.bottom, 20)
            }
        }
    }
}

// MARK: - Entry View (size-adaptive)
struct SocraticWidgetEntryView: View {
    @Environment(\.widgetFamily) var family
    let entry: SocraticEntry

    var body: some View {
        switch family {
        case .systemSmall:
            SocraticWidgetSmallView(entry: entry)
        case .systemMedium:
            SocraticWidgetMediumView(entry: entry)
        case .systemLarge:
            SocraticWidgetLargeView(entry: entry)
        default:
            SocraticWidgetMediumView(entry: entry)
        }
    }
}

// MARK: - Widget Configuration
@main
struct SocraticWidget: Widget {
    let kind: String = "SocraticWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: SocraticProvider()) { entry in
            SocraticWidgetEntryView(entry: entry)
        }
        .configurationDisplayName("Daily Wisdom")
        .description("A daily quote from Socratic to inspire your day.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge])
    }
}
