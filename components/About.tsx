import { apiClient } from "@/lib/api";
import AboutContent from "./AboutContent";

export default async function About() {
  let bio = "";
  try {
    const profile = await apiClient.profile.get();
    bio = profile.bio;
  } catch {
    bio = "I'm a full-stack software engineer who loves the craft of building things well and shipping fast. I care deeply about code quality, system design, and efficiency at every level — from developer workflows and tooling to application performance and end-user experience. Laravel is my home base, and I thrive when working on complex problems that demand both technical precision and thoughtful architecture.";
  }

  return <AboutContent bio={bio} />;
}
