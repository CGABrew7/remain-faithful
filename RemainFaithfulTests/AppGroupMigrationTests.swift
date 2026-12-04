import XCTest
@testable import RemainFaithful

final class AppGroupMigrationTests: XCTestCase {

    private var root: URL!
    private var flags: UserDefaults!

    override func setUp() {
        super.setUp()
        root = FileManager.default.temporaryDirectory.appendingPathComponent("rf-group-\(UUID().uuidString)", isDirectory: true)
        flags = UserDefaults(suiteName: "group.migration.flags.\(UUID().uuidString)")
    }

    override func tearDown() {
        try? FileManager.default.removeItem(at: root)
        super.tearDown()
    }

    func testUnreadableOldContainerDoesNothing() {
        let newSuite = "group.migration.new.\(UUID().uuidString)"
        AppGroupMigration.migrate(
            oldContainer: nil,
            newContainer: root,
            oldSuite: "group.migration.old.\(UUID().uuidString)",
            newSuite: newSuite,
            flagDefaults: flags
        )
        XCTAssertFalse(flags.bool(forKey: AppGroupMigration.migratedKey))
        XCTAssertNil(UserDefaults(suiteName: newSuite)?.string(forKey: "authToken"))
    }

    func testCopiesKeysAndFilesWithoutReplacingNewerValues() throws {
        let oldSuite = "group.migration.old.\(UUID().uuidString)"
        let newSuite = "group.migration.new.\(UUID().uuidString)"
        let oldDefaults = UserDefaults(suiteName: oldSuite)!
        oldDefaults.set("old-token", forKey: "authToken")
        oldDefaults.set(4, forKey: "authUserID")
        let newDefaults = UserDefaults(suiteName: newSuite)!
        newDefaults.set("keep-me", forKey: "authToken")
        oldDefaults.synchronize()
        newDefaults.synchronize()

        let oldContainer = root.appendingPathComponent("old", isDirectory: true)
        let newContainer = root.appendingPathComponent("new", isDirectory: true)
        try FileManager.default.createDirectory(at: oldContainer, withIntermediateDirectories: true)
        try Data("clip".utf8).write(to: oldContainer.appendingPathComponent("why.m4a"))
        try Data("note".utf8).write(to: oldContainer.appendingPathComponent("note.txt"))
        try FileManager.default.createDirectory(at: newContainer, withIntermediateDirectories: true)
        try Data("newer".utf8).write(to: newContainer.appendingPathComponent("why.m4a"))

        AppGroupMigration.migrate(
            oldContainer: oldContainer,
            newContainer: newContainer,
            oldSuite: oldSuite,
            newSuite: newSuite,
            flagDefaults: flags
        )

        let stored = UserDefaults(suiteName: newSuite)
        XCTAssertEqual(stored?.string(forKey: "authToken"), "keep-me")
        XCTAssertEqual(stored?.integer(forKey: "authUserID"), 4)
        XCTAssertEqual(try Data(contentsOf: newContainer.appendingPathComponent("why.m4a")), Data("newer".utf8))
        XCTAssertEqual(try Data(contentsOf: newContainer.appendingPathComponent("note.txt")), Data("note".utf8))
        XCTAssertTrue(flags.bool(forKey: AppGroupMigration.migratedKey))

        oldDefaults.set("later", forKey: "coachEnabled")
        AppGroupMigration.migrate(
            oldContainer: oldContainer,
            newContainer: newContainer,
            oldSuite: oldSuite,
            newSuite: newSuite,
            flagDefaults: flags
        )
        XCTAssertNil(UserDefaults(suiteName: newSuite)?.object(forKey: "coachEnabled"))
    }
}
