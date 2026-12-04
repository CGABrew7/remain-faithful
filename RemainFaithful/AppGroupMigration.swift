import Foundation

/// Copies the previous app-group container into the Woodfield group once.
/// A missing or unreadable old container is ignored.
enum AppGroupMigration {
    static let migratedKey = "appGroupMigratedToWoodfield"

    static func migrateIfNeeded() {
        migrate(
            oldContainer: FileManager.default.containerURL(
                forSecurityApplicationGroupIdentifier: SessionShield.previousAppGroupID
            ),
            newContainer: FileManager.default.containerURL(
                forSecurityApplicationGroupIdentifier: SessionShield.appGroupID
            ),
            oldSuite: SessionShield.previousAppGroupID,
            newSuite: SessionShield.appGroupID,
            flagDefaults: .standard
        )
    }

    static func migrate(
        oldContainer: URL?,
        newContainer: URL?,
        oldSuite: String,
        newSuite: String,
        flagDefaults: UserDefaults
    ) {
        if flagDefaults.bool(forKey: migratedKey) { return }
        guard let oldContainer, let newContainer else { return }
        guard oldContainer.standardizedFileURL != newContainer.standardizedFileURL else { return }
        copyDefaults(from: oldSuite, to: newSuite)
        copyFiles(from: oldContainer, to: newContainer)
        flagDefaults.set(true, forKey: migratedKey)
        UserDefaults(suiteName: newSuite)?.set(true, forKey: migratedKey)
    }

    private static func copyDefaults(from oldSuite: String, to newSuite: String) {
        guard let oldDefaults = UserDefaults(suiteName: oldSuite),
              let newDefaults = UserDefaults(suiteName: newSuite),
              let stored = oldDefaults.persistentDomain(forName: oldSuite) else { return }
        var merged = newDefaults.persistentDomain(forName: newSuite) ?? [:]
        for (key, value) in stored where key != migratedKey && merged[key] == nil {
            merged[key] = value
        }
        newDefaults.setPersistentDomain(merged, forName: newSuite)
    }

    private static func copyFiles(from source: URL, to destination: URL) {
        let manager = FileManager.default
        guard let children = try? manager.contentsOfDirectory(
            at: source,
            includingPropertiesForKeys: [.isDirectoryKey],
            options: [.skipsHiddenFiles]
        ) else { return }
        try? manager.createDirectory(at: destination, withIntermediateDirectories: true)
        for child in children {
            let target = destination.appendingPathComponent(child.lastPathComponent)
            var isDirectory: ObjCBool = false
            if manager.fileExists(atPath: child.path, isDirectory: &isDirectory), isDirectory.boolValue {
                copyFiles(from: child, to: target)
            } else if !manager.fileExists(atPath: target.path) {
                try? manager.copyItem(at: child, to: target)
            }
        }
    }
}
