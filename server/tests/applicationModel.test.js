
import { test } from "node:test";
import assert from "node:assert/strict";
import Application from "../models/Application.js";

// Test 1: Valid application data
test("should accept valid application data", async () => {
    const application = new Application({
        company: "Google",
        role: "Software Engineer Intern",
        status: "Applied",
        location: "Bangalore",
        notes: "Summer internship"
    });

    await assert.doesNotReject(() => application.validate());
});

// Test 2: Company name is required
test("should reject application without company name", async () => {
    const application = new Application({
        role: "Software Engineer",
        status: "Applied"
    });

    await assert.rejects(
        () => application.validate(),
        /Company name is required/
    );
});

// Test 3: Job role is required
test("should reject application without job role", async () => {
    const application = new Application({
        company: "Google",
        status: "Applied"
    });

    await assert.rejects(
        () => application.validate(),
        /Job role is required/
    );
});

// Test 4: Company name must have at least 2 characters
test("should reject company names shorter than 2 characters", async () => {
    const application = new Application({
        company: "G",
        role: "Software Engineer",
        status: "Applied"
    });

    await assert.rejects(
        () => application.validate(),
        /Company name must contain at least 2 characters/
    );
});

// Test 5: Invalid application status
test("should reject invalid application status", async () => {
    const application = new Application({
        company: "Google",
        role: "Software Engineer",
        status: "Unknown"
    });

    await assert.rejects(
        () => application.validate(),
        /not a valid enum value/
    );
});

test("should reject company names longer than 100 characters", async () => {
    const application = new Application({
        company: "A".repeat(101),
        role: "Software Engineer",
        status: "Applied"
    });

    await assert.rejects(
        () => application.validate(),
        /Company name cannot exceed 100 characters/
    );
});

test("should reject job roles longer than 100 characters", async () => {
    const application = new Application({
        company: "Google",
        role: "A".repeat(101),
        status: "Applied"
    });

    await assert.rejects(
        () => application.validate(),
        /Job role cannot exceed 100 characters/
    );
});

test("should reject notes longer than 1000 characters", async () => {
    const application = new Application({
        company: "Google",
        role: "Software Engineer",
        status: "Applied",
        notes: "A".repeat(1001)
    });

    await assert.rejects(
        () => application.validate(),
        /Notes cannot exceed 1000 characters/
    );
});
