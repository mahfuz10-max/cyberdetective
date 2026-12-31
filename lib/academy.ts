import { num, type Lesson } from "./shared";
const paths = [
  "Cybersecurity Foundations~সাইবার নিরাপত্তার ভিত্তি",
  "Phishing and Online Scams~ফিশিং ও অনলাইন প্রতারণা",
  "Internet and Network Security~ইন্টারনেট ও নেটওয়ার্ক নিরাপত্তা",
  "Web Application Security Fundamentals~ওয়েব অ্যাপ নিরাপত্তার ভিত্তি",
  "Personal Digital Privacy~ব্যক্তিগত ডিজিটাল গোপনীয়তা",
  "Incident Response and Recovery~ঘটনা মোকাবিলা ও পুনরুদ্ধার",
  "Cybersecurity Career Explorer~সাইবার নিরাপত্তায় পেশা",
];
const syllabus = `
25|ncsc|Unique passwords~স্বতন্ত্র পাসওয়ার্ড|A password manager generates and stores separate secrets. One leak then affects fewer accounts.~পাসওয়ার্ড ম্যানেজার আলাদা গোপন শব্দ তৈরি ও সংরক্ষণ করে। একটি ফাঁসে ক্ষতি কম হয়।|Mina separates her shop and mail logins.~মিনা দোকান ও মেইলে আলাদা পাসওয়ার্ড রাখেন।|Vault~ভল্ট|Generate~তৈরি|Save~রাখুন|What limits reuse?~পুনর্ব্যবহার কমায় কী?|Unique secrets~আলাদা পাসওয়ার্ড|One long shared phrase~একটি দীর্ঘ অভিন্ন বাক্য
27|ncsc|Authentication factors~পরিচয় যাচাইয়ের উপাদান|Different factor types combine something you know with something you possess. Two passwords are still one type.~জানা তথ্য ও নিজের যন্ত্র আলাদা উপাদান। দুটি পাসওয়ার্ড একই ধরনের।|Rafi confirms a login on his security key.~রাফি নিরাপত্তা চাবি দিয়ে প্রবেশ নিশ্চিত করেন।|Password~পাসওয়ার্ড|Key~চাবি|Session~সেশন|Which adds another factor to a password?~পাসওয়ার্ডে ভিন্ন উপাদান যোগ করে কী?|Security key~নিরাপত্তা চাবি|Another PIN~আরেকটি পিন
29|ncsc|Resilient access~প্রবেশ অক্ষুণ্ণ রাখা|Recovery must survive loss of a device without exposing a new route to strangers. Keep backup codes separately protected.~যন্ত্র হারালেও যেন নিজে ঢুকতে পারেন কিন্তু অন্য কেউ না পারে। বিকল্প কোড আলাদা সুরক্ষায় রাখুন।|Lina replaces a lost phone using an offline backup.~লিনা অফলাইন কপি দিয়ে নতুন ফোনে ফিরলেন।|Loss~হারানো|Backup~বিকল্প|Re-enroll~পুনর্নিবন্ধন|Where should the only backup live?~একমাত্র বিকল্প কপি কোথায় রাখবেন?|Separate secure storage~আলাদা নিরাপদ স্থানে|On that phone~একই ফোনে
1|ftc|Pressure cues~তাড়াহুড়োর লক্ষণ|Unexpected urgency narrows your attention. Pause and verify the claim outside the message.~অযাচিত তাড়ায় মনোযোগ কমে। থামুন ও বার্তার বাইরে যাচাই করুন।|A parcel notice gives Salma ten minutes.~সালমাকে পার্সেলের জন্য দশ মিনিট সময় দিয়েছে।|Pause~থামুন|Check~যাচাই|Decide~সিদ্ধান্ত|Which is independent?~স্বাধীন যাচাই কোনটি?|Original order history~মূল অর্ডার তালিকা|Sender’s screenshot~প্রেরকের ছবি
20|watch|Verify a voice~কণ্ঠ যাচাই|A voice may be synthetic. A callback to a stored contact avoids relying on a caller’s own proof.~কণ্ঠ কৃত্রিম হতে পারে। সংরক্ষিত নম্বরে ফোন করলে কলকারীর নিজের প্রমাণে নির্ভর করতে হয় না।|Tara calls her brother back after an urgent request.~জরুরি অনুরোধের পর তারা ভাইকে ফোন করলেন।|Voice~কণ্ঠ|Callback~ফেরত কল|Confirm~নিশ্চিত|Which number is safer?~কোন নম্বর নিরাপদ?|Previously saved~আগে রাখা|Newly supplied~সদ্য দেওয়া
3|ftc|Payment controls~অর্থ নিয়ন্ত্রণ|Separate request and approval. A second reviewer must verify the beneficiary through a known route.~অনুরোধ ও অনুমোদন আলাদা রাখুন। অন্য একজন পরিচিত পথে প্রাপক যাচাই করবেন।|Two bookkeepers review a vendor change.~দুই হিসাবরক্ষক সরবরাহকারীর পরিবর্তন দেখেন।|Request~অনুরোধ|Review~পর্যালোচনা|Release~ছাড়|What reduces redirection risk?~ভুল পথে টাকা যাওয়া কমায় কী?|Independent review~স্বাধীন যাচাই|Faster approval~দ্রুত অনুমোদন
7|ncsc|DNS and names~ডিএনএস ও নাম|DNS maps a name to network records, including addresses. A successful lookup says nothing about honest ownership.~ডিএনএস নাম থেকে ঠিকানাসহ নেটওয়ার্ক তথ্য খোঁজে। এতে মালিকের সততা প্রমাণ হয় না।|A browser resolves books.example before connecting.~ব্রাউজার সংযোগের আগে books.example খোঁজে।|Name~নাম|Resolver~রিজলভার|Address~ঠিকানা|What can DNS supply?~ডিএনএস কী দিতে পারে?|Address~ঠিকানা|Seller reputation~বিক্রেতার সুনাম
8|ncsc|HTTPS in transit~পথে এইচটিটিপিএস|TLS protects traffic between endpoints. A dishonest endpoint can still read information submitted to it.~টিএলএস দুই প্রান্তের মধ্যে তথ্য রক্ষা করে। অসৎ প্রাপকও পাঠানো তথ্য পড়তে পারে।|A fake cafe page also has HTTPS.~নকল ক্যাফের পাতাতেও HTTPS আছে।|Browser~ব্রাউজার|TLS~টিএলএস|Site~সাইট|What is protected?~কী সুরক্ষিত?|Data in transit~পথের তথ্য|Truth of an offer~অফারের সত্যতা
9|owasp|Firewall boundaries~ফায়ারওয়ালের সীমা|A firewall applies network rules to traffic. Allowed web traffic may still carry deceptive content.~ফায়ারওয়াল চলাচলের নিয়ম প্রয়োগ করে। অনুমোদিত সংযোগেও বিভ্রান্তিকর বিষয় থাকতে পারে।|A school allows its learning service but blocks unrelated inbound traffic.~স্কুল শিক্ষাসেবা চালু রেখে অন্য আগত সংযোগ আটকায়।|Packet~প্যাকেট|Policy~নীতি|Allow or deny~অনুমতি বা বাধা|What sets the decision?~সিদ্ধান্ত কিসে হয়?|Network policy~নেটওয়ার্ক নীতি|Page colors~পাতার রং
30|owasp|Sessions~সেশন|A session links requests to a signed-in identity. Closing a tab may leave the session valid.~সেশন অনুরোধের সঙ্গে পরিচয় মেলায়। ট্যাব বন্ধেও সেশন থাকতে পারে।|Noor logs out at a shared kiosk.~নূর সবার কিয়স্কে লগআউট করেন।|Sign in~প্রবেশ|Use~ব্যবহার|Sign out~প্রস্থান|What ends shared access?~প্রবেশ শেষ হয় কীভাবে?|Revoke session~সেশন বাতিল|Minimize window~উইন্ডো ছোট করা
6|owasp|Safe rendering~নিরাপদ প্রদর্শন|Validate input on the server and render untrusted text as text. Avoid executing markup supplied by visitors.~সার্ভারে তথ্য যাচাই করে সাধারণ লেখা হিসেবে দেখান। দর্শকের দেওয়া কোড চালাবেন না।|A library prints submitted reviews as plain text.~পাঠাগার মতামত সাধারণ লেখা হিসেবে দেখায়।|Input~তথ্য|Validate~যাচাই|Encode~এনকোড|How should reviews appear?~মতামত কীভাবে দেখাবেন?|Escaped text~নিরাপদ লেখা|Raw markup~সরাসরি মার্কআপ
36|owasp|Authorization boundaries~অনুমতির সীমা|Authentication establishes identity. Authorization checks permission on each resource and operation at the server.~পরিচয় যাচাই আর অনুমতি আলাদা। সার্ভার প্রতিটি সম্পদ ও কাজের অনুমতি দেখে।|A teacher can publish grades while students can only view their own.~শিক্ষক নম্বর দেন, শিক্ষার্থী কেবল নিজেরটি দেখে।|Identity~পরিচয়|Policy~নীতি|Resource~সম্পদ|Where must permission be enforced?~কোথায় অনুমতি কার্যকর হবে?|Server~সার্ভার|Hidden button~লুকানো বোতাম
5|ftc|Data minimization~কম তথ্য দেওয়া|Only share details needed for the task. Extra fields increase exposure if records leak.~শুধু দরকারি তথ্য দিন। তথ্য ফাঁস হলে অতিরিক্ত ঘরে ক্ষতি বাড়ে।|A newsletter needs an email, not a birth date.~নিউজলেটারে ইমেইল যথেষ্ট, জন্মদিন লাগে না।|Purpose~উদ্দেশ্য|Need~প্রয়োজন|Share~দিন|What should be omitted?~কী বাদ দেবেন?|Unnecessary details~অপ্রয়োজনীয় তথ্য|Required address~প্রয়োজনীয় ঠিকানা
22|ncsc|Location trails~অবস্থানের চিহ্ন|Photos, landmarks and repeated posts can reveal routines. Delay sharing and remove location tags.~ছবি ও নিয়মিত পোস্টে অভ্যাস বোঝা যায়। পরে শেয়ার করুন ও অবস্থানের ট্যাগ সরান।|A runner posts a route after leaving the park.~দৌড়বিদ পার্ক ছেড়ে পরে পথের ছবি দেন।|Capture~ছবি|Review~দেখুন|Delay~অপেক্ষা|What reveals patterns?~কী অভ্যাস প্রকাশ করে?|Repeated routes~নিয়মিত পথ|Private drafts~ব্যক্তিগত খসড়া
28|ncsc|Permission lifecycle~অনুমতির মেয়াদ|Review old permissions after changing jobs or devices. Access should end when its purpose ends.~কাজ বা যন্ত্র বদলালে পুরোনো অনুমতি দেখুন। প্রয়োজন ফুরালে অনুমতি সরান।|An editor revokes a former contractor’s access.~সম্পাদক সাবেক কর্মীর অনুমতি সরান।|Grant~দিন|Review~দেখুন|Revoke~সরান|When should access end?~কখন অনুমতি শেষ হবে?|When work ends~কাজ শেষে|Never~কখনো নয়
13|ftc|First response~প্রথম পদক্ষেপ|Stop further payments, contact the provider independently and preserve transaction records privately.~আর টাকা পাঠাবেন না। নিজে সেবাদাতার সঙ্গে যোগাযোগ করে নথি সুরক্ষায় রাখুন।|Sami disputes an unexpected debit in his wallet app.~সামি অ্যাপে অচেনা লেনদেন জানান।|Stop~থামুন|Report~জানান|Document~লিখুন|Who can check settlement?~লেনদেন কে দেখবে?|Payment provider~সেবাদাতা|Unknown caller~অপরিচিত কলকারী
31|ncsc|Mailbox recovery~মেইল উদ্ধার|After recovering an account, revoke unknown sessions, review forwarding rules and reset recovery options.~হিসাব ফিরে পেলে অচেনা সেশন বাতিল করে ফরওয়ার্ডিং ও পুনরুদ্ধার ব্যবস্থা দেখুন।|Ali finds an unfamiliar filter after a reset.~আলি রিসেটের পর অচেনা ফিল্টার পান।|Recover~উদ্ধার|Inspect~পরীক্ষা|Monitor~নজর|What might persist?~কী থেকে যেতে পারে?|Forwarding rules~ফরওয়ার্ড নিয়ম|A revoked session~বাতিল সেশন
33|cirt|Evidence timelines~প্রমাণের সময়রেখা|Keep originals unchanged. Record time zones and distinguish confirmed observations from assumptions.~মূল নথি অক্ষত রাখুন। সময় অঞ্চল লিখে অনুমান ও প্রমাণ আলাদা করুন।|A team compares local receipts with UTC events.~দল স্থানীয় রসিদ ও ইউটিসি ঘটনা মেলায়।|Preserve~রাখুন|Normalize~সময় মেলান|Compare~তুলনা|How do you align records?~নথি কীভাবে মেলাবেন?|Compare in one time zone~এক সময় অঞ্চলে তুলনা|Edit originals~মূল নথি বদল
19|nice|Security educator~নিরাপত্তা প্রশিক্ষক|Educators translate risks into practical decisions. Use fictional examples and measure understanding.~প্রশিক্ষক ঝুঁকি থেকে করণীয় শেখান। কাল্পনিক উদাহরণ দিয়ে বোঝাপড়া দেখুন।|A teacher builds a mock support call.~শিক্ষক কাল্পনিক সহায়তা কল বানান।|Explain~বোঝান|Practice~চর্চা|Reflect~ভাবুন|Choose a safe exercise.~নিরাপদ অনুশীলন কোনটি?|Fictional dialogue~কাল্পনিক সংলাপ|Private call recording~ব্যক্তিগত রেকর্ড
35|nice|Security analyst~নিরাপত্তা বিশ্লেষক|Analysts correlate events and prioritize harm. A single alert is a lead requiring context.~বিশ্লেষক ঘটনা মিলিয়ে ক্ষতি অনুযায়ী গুরুত্ব দেন। একটি সতর্কবার্তার প্রেক্ষাপট দরকার।|Iman compares a complaint with a settlement record.~ইমান অভিযোগ ও হিসাব মেলান।|Collect~সংগ্রহ|Correlate~মেলান|Prioritize~গুরুত্ব দিন|What strengthens a conclusion?~সিদ্ধান্ত শক্ত করে কী?|Independent record~স্বাধীন নথি|Repeated rumor~একই গুজব
34|nice|Response lead~ঘটনা মোকাবিলার নেতৃত্ব|Assign roles, define escalation thresholds and run tabletop exercises using synthetic records.~দায়িত্ব ভাগ করুন, কখন ঊর্ধ্বতনকে জানাবেন ঠিক করুন ও কাল্পনিক নথিতে মহড়া দিন।|A team rehearses an urgent payment dispute.~দল জরুরি লেনদেন বিরোধের মহড়া দেয়।|Assign~দায়িত্ব|Rehearse~মহড়া|Improve~উন্নতি|Which tests coordination safely?~নিরাপদে সমন্বয় যাচাই কীভাবে?|Tabletop exercise~কাল্পনিক মহড়া|Live customer data~আসল গ্রাহক তথ্য
`;
const walkthroughs =
  `Protect the vault with a unique master passphrase.~ভল্টের জন্য আলাদা মূল পাসফ্রেজ রাখুন।|Generate a different value for each service.~প্রতি সেবার জন্য নতুন পাসওয়ার্ড তৈরি করুন।|Check the saved site address before autofill.~স্বয়ংক্রিয়ভাবে পূরণের আগে সাইটের ঠিকানা দেখুন।
The first check tests what Rafi knows.~প্রথমে রাফির জানা তথ্য মেলে।|The key confirms possession of a registered device.~চাবিটি নিবন্ধিত যন্ত্র থাকার প্রমাণ দেয়।|Only after both checks does the service grant access.~দুটি পরীক্ষা শেষেই সেবা প্রবেশাধিকার দেয়।
A lost phone can remove the second factor.~ফোন হারালে দ্বিতীয় ধাপ ব্যবহার করা নাও যেতে পারে।|A separately stored code can restore access.~আলাদা রাখা কোডে প্রবেশ ফিরে আসতে পারে।|Remove the lost device and register its replacement.~হারানো যন্ত্র সরিয়ে নতুনটি যোগ করুন।
Let the deadline pass if necessary.~দরকার হলে সময়সীমা পেরিয়ে যেতে দিন।|Open the retailer’s own app from your device.~নিজের যন্ত্রে দোকানের অ্যাপ খুলুন।|Report any conflicting demands to the retailer.~অমিল দাবি দোকানকে জানান।
Treat familiar speech as a claim of identity.~পরিচিত কণ্ঠকে পরিচয়ের দাবি হিসেবে নিন।|Start a fresh call from your contacts.~নিজের পরিচিতি থেকে নতুন কল করুন।|Ask whether the person made the request.~তিনিই অনুরোধ করেছেন কি না জিজ্ঞেস করুন।
Record the requested beneficiary change.~প্রাপকের প্রস্তাবিত পরিবর্তন লিখুন।|Have a second person call the supplier on file.~অন্য কাউকে নথির নম্বরে ফোন করতে দিন।|Pay only after both checks agree.~উভয় যাচাই মিললে তবেই দিন।
The browser extracts the host name.~ব্রাউজার হোস্টের নাম নেয়।|A resolver finds the requested DNS record.~রিজলভার ডিএনএস নথি খোঁজে।|The client connects to the returned address.~ক্লায়েন্ট পাওয়া ঠিকানায় যুক্ত হয়।
The browser requests a secure session.~ব্রাউজার নিরাপদ সংযোগ চায়।|TLS authenticates the host and protects the channel.~টিএলএস হোস্ট যাচাই করে পথ সুরক্ষিত করে।|The destination can process submitted data.~গন্তব্য প্রেরিত তথ্য ব্যবহার করতে পারে।
Traffic reaches a network boundary.~তথ্য নেটওয়ার্ক সীমায় পৌঁছায়।|Rules match properties such as direction and destination.~নিয়মে দিক ও গন্তব্যের মতো বৈশিষ্ট্য মেলে।|Permitted traffic still needs application checks.~অনুমোদিত তথ্যও অ্যাপে যাচাই দরকার।
The service verifies Noor’s identity.~সেবা নূরের পরিচয় মেলায়।|The browser carries a temporary session cookie.~ব্রাউজার অস্থায়ী সেশন কুকি রাখে।|The service should invalidate the session on logout.~প্রস্থানে সার্ভারের সেশন বাতিল করা উচিত।
A reader submits a review.~পাঠক মতামত জমা দেন।|The server checks allowed fields and length.~সার্ভার ঘর ও দৈর্ঘ্য যাচাই করে।|Text rendering preserves the words without executing them.~কোড না চালিয়ে লেখা দেখানো হয়।
Identify the signed-in person from the session.~সেশন থেকে ব্যক্তিকে শনাক্ত করুন।|Check role and ownership for this specific grade.~নির্দিষ্ট ফলের জন্য ভূমিকা ও মালিকানা দেখুন।|Return only the permitted record.~শুধু অনুমোদিত নথি দিন।
The reader wants to receive news.~পাঠক খবর পেতে চান।|Delivery requires a working email address.~পাঠাতে একটি সচল ইমেইল লাগে।|Leave optional profile fields blank.~ঐচ্ছিক ঘর খালি রাখুন।
The camera may embed coordinates.~ক্যামেরা অবস্থানের তথ্য যোগ করতে পারে।|Check visible street signs as well as metadata.~মেটাডেটার সঙ্গে রাস্তার চিহ্নও দেখুন।|Avoid posting a location in real time.~বর্তমান অবস্থান সঙ্গে সঙ্গে পোস্ট এড়ান।
Give only the access needed for the assignment.~কাজের প্রয়োজনটুকু অনুমতি দিন।|Confirm the assignment is still active.~কাজ এখনও চলছে কি না জানুন।|Remove old links and shared-folder access.~পুরোনো লিংক ও ফোল্ডারের অনুমতি সরান।
Avoid further transactions or contact.~আর লেনদেন বা যোগাযোগ করবেন না।|Use the help channel inside the wallet.~ওয়ালেটের নিজস্ব সহায়তা নিন।|Keep reference numbers and timestamps privately.~নথি নম্বর ও সময় গোপনে রাখুন।
Use the service’s trusted recovery channel.~বিশ্বস্ত পুনরুদ্ধার পথ নিন।|Check filters, addresses and signed-in devices.~ফিল্টার, ঠিকানা ও যুক্ত যন্ত্র দেখুন।|Watch for new alerts and missing messages.~নতুন সতর্কতা ও হারানো মেইল দেখুন।
Keep the original receipt and event log.~মূল রসিদ ও ঘটনাপঞ্জি রাখুন।|Write converted times in a separate copy.~আলাদা কপিতে সময় রূপান্তর লিখুন।|Match transaction references as well as time.~সময়ের সঙ্গে লেনদেন নম্বর মেলান।
Describe one warning sign in plain language.~সহজ ভাষায় একটি লক্ষণ বোঝান।|Let learners choose a fictional response.~শিক্ষার্থীকে কাল্পনিক উত্তর বাছতে দিন।|Ask how the decision would change with new evidence.~নতুন প্রমাণে সিদ্ধান্ত কীভাবে বদলাবে জিজ্ঞেস করুন।
Gather only records relevant to the case.~শুধু প্রাসঙ্গিক নথি নিন।|Compare time, identity and reference numbers.~সময়, পরিচয় ও নথি নম্বর মেলান।|Address ongoing harm before historical issues.~আগের সমস্যার আগে চলমান ক্ষতি দেখুন।
Name an incident lead and a recorder.~দলনেতা ও নথিকার নির্ধারণ করুন।|Walk through the fictional timeline together.~একসঙ্গে কাল্পনিক সময়রেখা দেখুন।|Record gaps and assign the fixes.~ঘাটতি লিখে সমাধানের দায়িত্ব দিন।
`
    .trim()
    .split("\n");
export const lessons: (Lesson & { answer: number })[] = syllabus
  .trim()
  .split("\n")
  .map((line, i) => {
    const [n, ref, title, body, example, a, b, c, question, yes, no] =
      line.split("|");
    const answer = [1, 0, 0, 1, 0, 1, 1][i % 7];
    return {
      id: "lesson-" + num(i + 1),
      mission: "case-" + num(+n),
      path: paths[Math.floor(i / 3)],
      level: i % 3,
      ref,
      title,
      body,
      example,
      steps: [a, b, c],
      details: walkthroughs[i].split("|"),
      question,
      choices: answer ? [no, yes] : [yes, no],
      answer,
    };
  });
