import { initiateOutboundCall } from "./services/vapi.service.ts";

async function main() {
  try {
    console.log("Testing Vapi initiateOutboundCall...");
    const res = await initiateOutboundCall({
      phoneNumber: "9876543210",
      userName: "Test User",
      userEmail: "test@example.com",
      preferredCourse: "CSE",
    });
    console.log("Vapi response:", res);
  } catch (err: any) {
    console.error("Vapi Test Error:", err.message);
    if (err.details) {
      console.error("Vapi Error Details:", JSON.stringify(err.details, null, 2));
    }
  }
  process.exit(0);
}

main();
