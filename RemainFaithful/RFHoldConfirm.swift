import SwiftUI
import UIKit

/// Hold to confirm a destructive action. Releasing early drains the fill.
/// VoiceOver and Switch Control keep a plain Confirm path. Reduce Motion
/// keeps the hold, and skips the fill movement.
struct RFHoldConfirmButton: View {
    let title: String
    var isEnabled: Bool = true
    var isLoading: Bool = false
    var holdSeconds: TimeInterval = 1.2
    let action: () -> Void

    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.accessibilityVoiceOverEnabled) private var voiceOver

    @State private var progress: CGFloat = 0
    @State private var holdTask: Task<Void, Never>?

    private var plainConfirm: Bool {
        voiceOver || UIAccessibility.isSwitchControlRunning
    }

    private var canAct: Bool { isEnabled && !isLoading }

    var body: some View {
        VStack(spacing: 8) {
            control
            if !plainConfirm {
                Text("Hold to confirm")
                    .font(.system(size: 13, weight: .medium))
                    .foregroundStyle(Color.white.opacity(0.62))
                    .accessibilityHidden(true)
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(title)
        .accessibilityHint(plainConfirm ? "Confirms this action." : "Hold to confirm. Or use the Confirm action.")
        .accessibilityAddTraits(.isButton)
        .accessibilityAction(named: "Confirm") { commit() }
        .onDisappear { cancelHold(drain: false) }
    }

    @ViewBuilder
    private var control: some View {
        let face = labelFace
        if plainConfirm {
            Button(action: commit) { face }
                .disabled(!canAct)
                .buttonStyle(.plain)
        } else {
            face
                .contentShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
                .gesture(holdGesture)
                .opacity(canAct ? 1 : 0.45)
                .allowsHitTesting(canAct)
        }
    }

    private var labelFace: some View {
        ZStack(alignment: .leading) {
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .fill(Color(red: 0.90, green: 0.30, blue: 0.30).opacity(canAct ? 1 : 0.30))
            GeometryReader { geo in
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .fill(Color.white.opacity(0.22))
                    .frame(width: max(0, geo.size.width * progress), height: 52)
            }
            .frame(height: 52)
            .clipShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
            Group {
                if isLoading {
                    ProgressView().tint(.white)
                } else {
                    Text(title)
                        .font(.system(size: 16, weight: .semibold))
                        .foregroundStyle(.white)
                }
            }
            .frame(maxWidth: .infinity)
        }
        .frame(maxWidth: .infinity)
        .frame(height: 52)
    }

    private var holdGesture: some Gesture {
        DragGesture(minimumDistance: 0)
            .onChanged { _ in
                guard canAct, holdTask == nil else { return }
                startHold()
            }
            .onEnded { _ in
                if progress < 1 {
                    cancelHold(drain: true)
                }
            }
    }

    private func startHold() {
        holdTask?.cancel()
        if reduceMotion {
            progress = 1
        } else {
            withAnimation(.linear(duration: holdSeconds)) {
                progress = 1
            }
        }
        holdTask = Task { @MainActor in
            let nanos = UInt64(holdSeconds * 1_000_000_000)
            try? await Task.sleep(nanoseconds: nanos)
            guard !Task.isCancelled else { return }
            commit()
        }
    }

    private func cancelHold(drain: Bool) {
        holdTask?.cancel()
        holdTask = nil
        guard drain else {
            progress = 0
            return
        }
        if reduceMotion {
            progress = 0
        } else {
            withAnimation(.easeOut(duration: 0.22)) {
                progress = 0
            }
        }
    }

    private func commit() {
        guard canAct else { return }
        holdTask?.cancel()
        holdTask = nil
        progress = 1
        UIImpactFeedbackGenerator(style: .rigid).impactOccurred()
        action()
    }
}

/// Calm gold fill for the clean streak card. Height follows this week's clean days.
struct RFStreakFill: View {
    let marks: [StreakMark]
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var shown: CGFloat = 0

    private var level: CGFloat {
        guard !marks.isEmpty else { return 0 }
        let clean = marks.filter { $0 == .clean }.count
        return CGFloat(clean) / CGFloat(marks.count)
    }

    var body: some View {
        GeometryReader { geo in
            VStack(spacing: 0) {
                Spacer(minLength: 0)
                Rectangle()
                    .fill(Color.rfGold.opacity(0.10))
                    .frame(height: geo.size.height * shown)
            }
        }
        .allowsHitTesting(false)
        .accessibilityHidden(true)
        .onAppear { settle() }
        .onChange(of: level) { _, _ in settle() }
    }

    private func settle() {
        if reduceMotion {
            shown = level
        } else {
            withAnimation(.easeInOut(duration: 0.7)) {
                shown = level
            }
        }
    }
}
