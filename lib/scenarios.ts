import { num, type Card, type Stage } from "./shared";
export type Puzzle = Stage & {
  answer: number;
  proof: number[];
  risk: number;
  why: string;
};
export type Mission = Card & { stages: Puzzle[] };
// Mode, topic, risk, source, case, situation, decisive observation, response, alternative, explanation.
const rows = `
0|7|2|Parcel Desk · notice@parcel-queue.example|The missing parcel~নিখোঁজ পার্সেল|A delivery notice arrives the morning after you order a book.~বই কেনার পরদিন সকালে একটি ডেলিভারি বার্তা এল।|The message asks for a second delivery fee, but the order says paid in full.~আবার ডেলিভারি ফি চেয়েছে, অথচ অর্ডারে সব পরিশোধিত।|Check the original order directly~মূল অর্ডার খুলে দেখুন|Pay the small difference~সামান্য বাকি টাকা দিন|The fee conflicts with your receipt. Open the store independently and report the message if the order is unchanged.~রসিদের সঙ্গে ফির মিল নেই। নিজে দোকানের অ্যাপ খুলুন। অর্ডার অপরিবর্তিত থাকলে বার্তাটি রিপোর্ট করুন।
0|9|0|Library · alerts@leaf.example|Due tomorrow~ফেরতের সময়|You borrowed two novels. A reminder arrives from your library.~দুটি উপন্যাস ধার নিয়েছেন। পাঠাগার থেকে বার্তা এল।|The due dates match the library app and no action or payment is requested.~অ্যাপে একই তারিখ আছে। টাকা বা কোনো পদক্ষেপ চায়নি।|Return the books as planned~সময়মতো বই ফেরত দিন|Report a payment scam~টাকা চাওয়ার অভিযোগ করুন|An independently matching reminder with no demand is low risk. Keep using the library app.~আলাদাভাবে যাচাই করা তথ্য মিলেছে। কোনো দাবি নেই। পাঠাগারের অ্যাপ ব্যবহার করুন।
0|14|2|Finance · team@studio.example|The revised invoice~বদলে যাওয়া চালান|A supplier appears to change its payment instructions.~সরবরাহকারী নাকি টাকা পাঠানোর নিয়ম বদলেছে।|The new beneficiary is a private individual, unlike the signed contract.~চুক্তির প্রতিষ্ঠানের বদলে ব্যক্তিগত হিসাবে টাকা চায়।|Call the contracted number~চুক্তির নম্বরে ফোন করুন|Reply to confirm the change~উত্তর দিয়ে নিশ্চিত হন|A compromised mailbox can confirm its own lie. Freeze the transfer and verify outside the thread.~দখল হওয়া মেইল থেকেও মিথ্যা নিশ্চিত করা যায়। লেনদেন থামিয়ে অন্য পথে যাচাই করুন।
0|5|1|Campus · office@grant.example|Shortlisted~প্রাথমিক তালিকা|A grant notice asks you to attend a campus interview.~বৃত্তির সাক্ষাৎকারের ডাক এসেছে।|The application number matches, but the interview is absent from the portal.~আবেদন নম্বর মিললেও পোর্টালে সাক্ষাৎকার নেই।|Ask the registrar independently~রেজিস্ট্রারকে সরাসরি জিজ্ঞেস করুন|Assume acceptance~নির্বাচিত ধরে নিন|An application number alone cannot prove who wrote the invitation. Verify through the institution before travelling.~শুধু আবেদন নম্বর প্রেরকের পরিচয় প্রমাণ করে না। যাওয়ার আগে প্রতিষ্ঠানে যাচাই করুন।
0|15|2|People team · records@team.example|The census form~কর্মী জরিপ|A staff survey lands in a public mailing list.~সবার মেইলে কর্মী জরিপ এসেছে।|The form requires passport scans from every respondent.~সবার পাসপোর্টের কপি বাধ্যতামূলক।|Flag it to HR~মানবসম্পদ বিভাগে জানান|Send a watermarked scan~জলছাপ দিয়ে কপি দিন|A survey does not justify collecting identity documents. Verify the purpose and refuse unnecessary disclosure.~জরিপে পরিচয়পত্র দরকার নেই। উদ্দেশ্য যাচাই করুন এবং অপ্রয়োজনীয় তথ্য দেবেন না।
0|16|1|Relief desk · news@aid.example|After the flood~বন্যার পরে|A local club forwards an emergency donation appeal.~স্থানীয় ক্লাব ত্রাণের আবেদন পাঠিয়েছে।|The organizers give no independently verifiable registration details.~আয়োজকের নিবন্ধন যাচাইয়ের তথ্য নেই।|Check a charity register~নিবন্ধন যাচাই করুন|Forward it immediately~এখনই ছড়িয়ে দিন|Good intentions can spread unverified appeals. Confirm the charity and its donation channel first.~ভালো উদ্দেশ্যেও ভুয়া আবেদন ছড়ায়। আগে সংস্থা ও অনুদানের মাধ্যম যাচাই করুন।
1|9|2|https://bank.example.offer.test|Beyond the padlock~তালার আড়ালে|A page looks like your bank at bank.example.~ব্যাংকের bank.example সাইটের মতো দেখতে পাতা।|The address ends in offer.test, not bank.example.~ঠিকানার শেষে offer.test, bank.example নয়।|Use the saved bank address~সংরক্ষিত ব্যাংক ঠিকানা খুলুন|Trust the HTTPS label~HTTPS দেখে বিশ্বাস করুন|HTTPS protects the connection to offer.test. It cannot establish that the site belongs to your bank.~HTTPS শুধু offer.test পর্যন্ত সংযোগ সুরক্ষিত রাখে। ব্যাংকের মালিকানা প্রমাণ করে না।
1|10|2|https://menu.example|Table twelve~বারো নম্বর টেবিল|A restaurant menu opens from a QR sticker.~রেস্তোরাঁর কিউআর স্টিকার থেকে মেনু খুলেছেন।|The menu demands permission to read contacts.~মেনু দেখতে পরিচিতির তালিকা চায়।|Deny and ask staff~অনুমতি না দিয়ে কর্মীকে বলুন|Allow just this once~একবার অনুমতি দিন|A menu needs no contacts. A sticker can be replaced. Ask staff for a trusted copy.~মেনুতে পরিচিতির তালিকা লাগে না। স্টিকার পাল্টানো যায়। কর্মীর কাছে মেনু চান।
1|1|2|https://helpdesk.example|The red alert~লাল সতর্কতা|A news page suddenly shows a device warning.~খবর পড়ার সময় যন্ত্রে বিপদের বার্তা এল।|The pop-up demands remote control to remove a supposed infection.~ভাইরাস দূর করতে পপ-আপটি দূর থেকে নিয়ন্ত্রণ চায়।|Close the tab and use device settings~ট্যাব বন্ধ করে সেটিংস দেখুন|Call the pop-up number~দেখানো নম্বরে ফোন করুন|A web banner is not a trusted device diagnosis. Deny access and use built-in security tools.~বিজ্ঞাপন যন্ত্রের রোগ নির্ণয় করে না। অনুমতি বাতিল করে নিজস্ব নিরাপত্তা ব্যবস্থা দেখুন।
1|3|1|https://weave.example|The new storefront~নতুন দোকান|A shop advertises handwoven cloth at regular prices.~হাতে বোনা কাপড় স্বাভাবিক দামে বিক্রি হচ্ছে।|There is no return policy or independent trading history.~ফেরত নীতি বা স্বাধীন ক্রেতা পর্যালোচনা নেই।|Check buyer protection first~ক্রেতা সুরক্ষা দেখুন|Rely on product photos~ছবির ওপর ভরসা করুন|Missing terms make disputes difficult. Verify the seller before committing funds.~শর্ত না থাকলে অভিযোগ করা কঠিন। টাকা দেওয়ার আগে বিক্রেতা যাচাই করুন।
1|8|2|https://credit.example|Approved in seconds~মুহূর্তে অনুমোদন|A loan calculator displays an instant offer.~ঋণের হিসাব করতে গিয়ে তাৎক্ষণিক অফার পেলেন।|A deposit is required to release the approved loan to you.~অনুমোদিত ঋণ পেতে আগে জামানত পাঠাতে বলে।|Verify the lender with a regulator~নিয়ন্ত্রকের কাছে যাচাই করুন|Send the deposit~জামানত দিন|An advance payment to unlock credit is a danger sign. Stop and verify licensing independently.~ঋণ ছাড়ের আগে টাকা চাওয়া বিপদের লক্ষণ। থামুন এবং লাইসেন্স যাচাই করুন।
1|15|0|https://clinic.example|Booking receipt~বুকিং রসিদ|You just reserved an appointment in a bookmarked portal.~সংরক্ষিত পোর্টালে অ্যাপয়েন্টমেন্ট নিয়েছেন।|The confirmation appears in the same session and shows only the time you selected.~একই সেশনে শুধু আপনার নির্বাচিত সময় দেখায়।|Save the time privately~সময়টি ব্যক্তিগতভাবে রাখুন|Post a screenshot publicly~ছবি সবার সঙ্গে ভাগ করুন|This is expected confirmation. Keep even ordinary appointment details private.~এটি প্রত্যাশিত নিশ্চিতকরণ। সাক্ষাতের তথ্যও ব্যক্তিগত রাখুন।
2|0|2|Wallet desk · Dhaka~ওয়ালেট ডেস্ক · ঢাকা|The phantom refund~অদৃশ্য ফেরত|A stranger says they sent you money by mistake.~অপরিচিত ব্যক্তি ভুল করে টাকা পাঠানোর কথা বলছেন।|Only their screenshot shows a credit. Your wallet ledger shows none.~শুধু তাঁর ছবিতে টাকা এসেছে। ওয়ালেটের হিসাবে নেই।|Consult the wallet provider~ওয়ালেট সেবাদাতাকে জানান|Return half as a gesture~অর্ধেক ফেরত দিন|Screenshots are editable. Trust your own transaction history and let the provider resolve any dispute.~ছবি বদলানো যায়। নিজের লেনদেনের ইতিহাস দেখুন এবং সেবাদাতাকে সমাধান করতে দিন।
2|4|2|Recruiter · Chattogram~নিয়োগকারী · চট্টগ্রাম|A desk by Monday~সোমবারেই চাকরি|A recruiter offers a remote design job.~ঘরে বসে ডিজাইনের চাকরির প্রস্তাব।|You must pay the interviewer for an equipment voucher.~সরঞ্জামের ভাউচারের জন্য সাক্ষাৎকার গ্রহণকারীকে টাকা দিতে হবে।|Check the employer’s career page~প্রতিষ্ঠানের চাকরির পাতা দেখুন|Buy the voucher~ভাউচার কিনুন|Paying a stranger to secure work risks losing money. Check the vacancy through the employer directly.~কাজ পেতে অপরিচিতকে টাকা দিলে ক্ষতি হতে পারে। প্রতিষ্ঠানে সরাসরি খোঁজ নিন।
2|18|2|Prize office~পুরস্কার বিভাগ|Winning ticket~বিজয়ী টিকিট|A festival draw names you as a winner.~উৎসবের লটারিতে নাকি জিতেছেন।|You never entered and a release fee is due today.~অংশ নেননি অথচ আজই পুরস্কার ছাড়ের ফি চায়।|Reject and report the offer~প্রত্যাখ্যান ও রিপোর্ট করুন|Negotiate the fee~ফি কমাতে বলুন|Paying to collect an unsolicited prize creates a loss, not a prize. Preserve the notice and report it.~অচেনা পুরস্কার পেতে ফি দিলে ক্ষতি হয়। বার্তাটি রেখে রিপোর্ট করুন।
2|11|2|Travel friend~ভ্রমণসঙ্গী|Stranded abroad~বিদেশে আটকা|An online partner reports a travel emergency.~অনলাইনের সঙ্গী বিদেশে বিপদের কথা বলেছেন।|They refuse independent contact and insist on gift cards.~অন্য পথে কথা বলতে নারাজ। উপহার কার্ডই চান।|Pause and consult a trusted friend~থেমে বন্ধুর মত নিন|Send one card~একটি কার্ড পাঠান|Isolation and irreversible gifts are strong warning signs. Seek a second opinion and stop payments.~বিচ্ছিন্ন রাখা ও ফেরত অযোগ্য উপহার চাওয়া বিপদের লক্ষণ। অন্যের পরামর্শ নিন এবং টাকা পাঠানো বন্ধ করুন।
2|12|2|Token exchange~টোকেন বাজার|Frozen balance~আটকে থাকা টাকা|A trading dashboard displays sudden profits.~ট্রেডিং পাতায় হঠাৎ লাভ দেখাচ্ছে।|Withdrawals require another crypto transfer to a personal wallet.~তুলতে হলে ব্যক্তিগত ওয়ালেটে আরও ক্রিপ্টো পাঠাতে হবে।|Stop deposits and save records~জমা থামিয়ে নথি রাখুন|Pay to test a withdrawal~পরীক্ষার জন্য টাকা দিন|A dashboard can display invented balances. Further transfers may be irreversible. Contact the payment provider quickly.~ভুয়া লাভ দেখানো যায়। পাঠানো অর্থ ফেরত নাও আসতে পারে। দ্রুত লেনদেন সেবাদাতাকে জানান।
2|13|2|Investors circle~বিনিয়োগ দল|No downside~লোকসান নেই|A cousin recommends a savings club.~আত্মীয় একটি সঞ্চয় দলের কথা বললেন।|The organizer guarantees huge weekly returns without any risk.~ঝুঁকি ছাড়াই প্রতি সপ্তাহে বিপুল লাভের নিশ্চয়তা।|Check registration and avoid paying~নিবন্ধন দেখুন, টাকা দেবেন না|Trust family referrals~আত্মীয়ের কথায় যোগ দিন|A family referral does not remove investment risk. Verify licensing and reject unrealistic guarantees.~আত্মীয়ের সুপারিশে ঝুঁকি যায় না। লাইসেন্স দেখুন এবং অবাস্তব নিশ্চয়তা এড়ান।
`;
const more = `
3|6|2|Wallet support~ওয়ালেট সহায়তা|The verification call~যাচাইয়ের কল|“I can reverse that charge.”~“কাটা টাকা ফেরত দিতে পারি।”|“Read out the one-time code you just received.”~“এইমাত্র পাওয়া একবারের কোডটি বলুন।”|Hang up and contact in-app support~ফোন রেখে অ্যাপে সহায়তা নিন|Read part of the code~কোডের অংশ বলুন|A verification code can authorize an action. Never share even part of it. Report the caller.~কোডে লেনদেন অনুমোদিত হতে পারে। কোনো অংশ দেবেন না। কলটি রিপোর্ট করুন।
3|2|2|Friend request~বন্ধুত্বের অনুরোধ|A second profile~দ্বিতীয় প্রোফাইল|“It’s me, I lost my old profile.”~“আমি পুরোনো প্রোফাইল হারিয়েছি।”|A duplicate profile needs emergency funds and insists you avoid the old number.~সদৃশ প্রোফাইল জরুরি টাকা চায়, পুরোনো নম্বরে ফোন করতে মানা করে।|Call the saved number~সংরক্ষিত নম্বরে ফোন করুন|Trust the profile picture~ছবি দেখে বিশ্বাস করুন|Images can be copied. Verify with your friend through an established channel and report copies.~ছবি নকল হয়। পরিচিত মাধ্যমে বন্ধুর সঙ্গে যাচাই করুন ও নকল প্রোফাইল রিপোর্ট করুন।
3|17|2|Director · voice note~পরিচালক · কণ্ঠবার্তা|A familiar voice~পরিচিত কণ্ঠ|A voice note sounds like your director.~পরিচালকের কণ্ঠে বার্তা এসেছে।|“Skip the second approval and keep this transfer secret.”~“দ্বিতীয় অনুমোদন বাদ দিন। লেনদেন গোপন রাখুন।”|Enforce dual approval~দুই অনুমোদন বজায় রাখুন|Accept voice as proof~কণ্ঠকে প্রমাণ ধরুন|Voices can be synthesized. The request bypasses a safeguard. Confirm by a known channel.~কণ্ঠ নকল করা যায়। সুরক্ষার নিয়ম ভাঙতে বলেছে। পরিচিত মাধ্যমে যাচাই করুন।
3|1|2|Service technician~সেবা কর্মী|Screen share~পর্দা ভাগ|“I’m here to fix your slow connection.”~“ধীর সংযোগ ঠিক করতে এসেছি।”|The caller demands a view of your banking screen.~কলকারী ব্যাংকিং পর্দা দেখতে চায়।|Disconnect and report~সংযোগ কেটে জানান|Hide only the balance~শুধু ব্যালান্স লুকান|Sharing can reveal private details beyond the balance. Stop sharing and review granted access.~ব্যালান্স ছাড়াও তথ্য দেখা যায়। শেয়ার বন্ধ করে অনুমতি পরীক্ষা করুন।
3|9|1|Office reception~অফিস অভ্যর্থনা|After hours~অফিসের পরে|“I’m the new courier. Is anyone still there?”~“আমি নতুন কুরিয়ার। কেউ কি আছেন?”|The caller wants staff schedules before providing a tracking reference.~ট্র্যাকিং নম্বর না দিয়ে কর্মীদের সময়সূচি চায়।|Refer to the public desk~সাধারণ ডেস্কে পাঠান|Share closing routines~বন্ধের সময়সূচি দিন|Schedules expose routines. Use a public contact until identity is confirmed.~সময়সূচিতে ব্যক্তিগত অভ্যাস প্রকাশ পায়। পরিচয় যাচাই পর্যন্ত সাধারণ যোগাযোগপথ ব্যবহার করুন।
3|3|2|Marketplace buyer~ক্রেতা|Off the platform~প্ল্যাটফর্মের বাইরে|“I can pay full price.”~“পুরো দাম দেব।”|The buyer requires a separate payment portal to receive your funds.~টাকা নিতে ক্রেতার আলাদা পেমেন্ট পোর্টাল ব্যবহার করতে বলে।|Keep checkout in the marketplace~বাজারের নিজস্ব পদ্ধতিতে থাকুন|Switch payment sites~অন্য সাইটে যান|Moving outside checkout can remove dispute protection. Keep evidence inside the service.~বাইরে গেলে অভিযোগের সুরক্ষা হারাতে পারেন। সেবার ভেতরেই প্রমাণ রাখুন।
4|15|2|Account review~হিসাব পর্যালোচনা|One key, three doors~এক চাবি তিন দরজা|Review a fictional account vault.~কাল্পনিক ভল্ট পরীক্ষা করুন।|Email and shopping share the same leaked password.~ইমেইল ও কেনাকাটায় একই ফাঁস হওয়া পাসওয়ার্ড।|Replace each with a unique secret~আলাদা পাসওয়ার্ড দিন|Change the shop only~শুধু দোকানে বদলান|Reuse extends one breach to other accounts. Start with email and use a password manager.~একটি ফাঁসে অন্য হিসাবও ঝুঁকিতে পড়ে। ইমেইল দিয়ে শুরু করে পাসওয়ার্ড ম্যানেজার ব্যবহার করুন।
4|15|1|Passphrase audit~পাসফ্রেজ যাচাই|A predictable phrase~অনুমানযোগ্য বাক্য|Compare two synthetic password strategies.~দুটি কাল্পনিক পদ্ধতি তুলনা করুন।|A long phrase uses a famous quotation and a birth year.~দীর্ঘ বাক্যে বিখ্যাত উক্তি ও জন্মসাল আছে।|Generate unrelated random words~এলোমেলো অসংযুক্ত শব্দ নিন|Add punctuation only~শুধু যতিচিহ্ন দিন|Length helps most with unpredictability. Use a unique generated phrase without personal details.~দৈর্ঘ্যের সঙ্গে অনিশ্চয়তাও দরকার। ব্যক্তিগত তথ্য ছাড়া অনন্য বাক্য নিন।
4|6|2|Login events~প্রবেশের ঘটনা|Midnight prompts~মধ্যরাতের অনুরোধ|Your device keeps asking to approve a login.~বারবার প্রবেশের অনুমতি চায়।|No sign-in was initiated by the owner.~মালিক প্রবেশের চেষ্টা করেননি।|Deny and review sessions~প্রত্যাখ্যান করে সেশন দেখুন|Approve to silence alerts~থামাতে অনুমতি দিন|An unexpected prompt can grant access. Deny it, secure the account and review devices.~অপ্রত্যাশিত অনুরোধে অনুমতি দিলে অন্য কেউ ঢুকতে পারে। নাকচ করে হিসাব ও যন্ত্র পরীক্ষা করুন।
4|15|1|Recovery audit~পুনরুদ্ধার যাচাই|An old number~পুরোনো নম্বর|A fictional profile still lists a previous phone.~প্রোফাইলে আগের ফোন রয়েছে।|The recovery number has been reassigned.~নম্বর এখন অন্যের।|Update recovery channels~পুনরুদ্ধারের মাধ্যম বদলান|Keep it as a backup~বিকল্প হিসেবে রাখুন|An old number may reach a stranger. Update it while you still have access and save backup codes offline.~পুরোনো নম্বর অপরিচিতের হতে পারে। প্রবেশ থাকতেই বদলান এবং ব্যাকআপ কোড অফলাইনে রাখুন।
4|6|0|Device log~যন্ত্রের লগ|New phone~নতুন ফোন|You set up a passkey on your own device.~নিজের যন্ত্রে পাসকি চালু করেছেন।|Device, service and time all match the registration you initiated.~যন্ত্র, সেবা ও সময় আপনার নিবন্ধনের সঙ্গে মেলে।|Check backup access~বিকল্প প্রবেশ যাচাই করুন|Disable every protection~সব সুরক্ষা বন্ধ করুন|This enrollment is expected. Keep the passkey and verify recovery options in case the phone is lost.~এটি প্রত্যাশিত নিবন্ধন। পাসকি রাখুন এবং ফোন হারালে পুনরুদ্ধারের উপায় দেখুন।
4|15|2|Shared terminal~সবার কম্পিউটার|Still signed in~এখনও লগইন|A library visit ended an hour ago.~পাঠাগার ছেড়েছেন এক ঘণ্টা আগে।|The public browser remains signed in to your mailbox.~সবার ব্রাউজারে মেইল এখনও খোলা।|Revoke the session remotely~দূর থেকে সেশন বাতিল করুন|Wait for automatic logout~নিজে থেকে বন্ধ হওয়া পর্যন্ত অপেক্ষা করুন|A live session may bypass a password prompt. Revoke it from a trusted device and inspect recent activity.~চালু সেশনে পাসওয়ার্ড নাও লাগতে পারে। বিশ্বস্ত যন্ত্রে বাতিল ও কার্যকলাপ পরীক্ষা করুন।
5|15|2|Mail audit~মেইল নিরীক্ষা|Silent forwarding~নীরব ফরওয়ার্ড|Rina stops receiving invoices after an unfamiliar login.~অচেনা লগইনের পর রিনা চালান পাচ্ছেন না।|A new forwarding rule redirects invoices to an unknown inbox.~নতুন নিয়মে চালান অচেনা মেইলে যাচ্ছে।|Remove the rule and revoke sessions~নিয়ম মুছে সেশন বাতিল করুন|Clear the inbox~ইনবক্স খালি করুন|Forwarding can survive password changes. Review mailbox rules and reset account access.~পাসওয়ার্ড বদলালেও নিয়ম থেকে যেতে পারে। মেইলের নিয়ম ও প্রবেশ ঠিক করুন।
5|4|2|Talent desk~নিয়োগ দপ্তর|The empty office~খালি অফিস|Three applicants report the same interview.~তিনজন একই সাক্ষাৎকারের কথা বলেছেন।|All paid a personal wallet before receiving contracts.~চুক্তির আগেই সবাই ব্যক্তিগত ওয়ালেটে টাকা দিয়েছেন।|Suspend payments and inform applicants~টাকা বন্ধ করে সবাইকে জানান|Wait for another invoice~আরেকটি চালানের অপেক্ষা করুন|Payments before employment and an unverified recruiter indicate risk. Preserve receipts.~কাজের আগে টাকা ও অযাচাইকৃত নিয়োগকারী ঝুঁকির লক্ষণ। রসিদ রাখুন।
5|0|2|Wallet audit~ওয়ালেট নিরীক্ষা|The double debit~দুইবার টাকা কাটা|A customer reports an unexpected mobile payment.~গ্রাহক অপ্রত্যাশিত মোবাইল লেনদেন দেখেছেন।|Two debits have different transaction IDs for one purchase.~এক কেনাকাটায় দুই ভিন্ন লেনদেন নম্বর।|Dispute through official support~সেবার নিজস্ব সহায়তায় জানান|Send a third payment~তৃতীয়বার দিন|Distinct IDs require reconciliation. Avoid further payments until the provider checks both.~ভিন্ন নম্বর মিলিয়ে দেখতে হবে। যাচাইয়ের আগে টাকা দেবেন না।
5|17|2|Studio operations~স্টুডিও পরিচালনা|The substitute director~বদলি পরিচালক|A video meeting authorizes a rush purchase.~ভিডিও সভায় জরুরি কেনাকাটার অনুমতি।|A new account replaced the director during the vote.~ভোটের সময় পরিচালকের বদলে নতুন অ্যাকাউন্ট এসেছে।|Verify through a known line~পরিচিত নম্বরে যাচাই করুন|Trust the video alone~শুধু ভিডিও বিশ্বাস করুন|Video can be manipulated. Verify the participant and authorization record separately.~ভিডিও বদলানো যায়। অংশগ্রহণকারী ও অনুমোদন আলাদাভাবে যাচাই করুন।
5|3|2|Seller desk~বিক্রয় ডেস্ক|The vanished camera~উধাও ক্যামেরা|A camera sold online is ready for pickup.~অনলাইনে বিক্রি করা ক্যামেরা নিতে লোক এসেছে।|The platform records no payment despite a buyer receipt.~ক্রেতার রসিদ থাকলেও সাইটে টাকা আসেনি।|Hold the item~পণ্য আটকে রাখুন|Release the camera~ক্যামেরা দিন|A receipt image is weaker than your own settlement record. Keep the item until confirmed.~ছবির চেয়ে নিজের হিসাব নির্ভরযোগ্য। নিশ্চিত না হওয়া পর্যন্ত পণ্য রাখুন।
5|14|2|Accounts payable~হিসাব বিভাগ|Friday cut-off~শুক্রবারের সময়সীমা|A new payroll file arrives near closing time.~অফিস বন্ধের আগে নতুন বেতন ফাইল এল।|Seven employees suddenly share one payout account.~সাত কর্মীর টাকা হঠাৎ একই হিসাবে যাচ্ছে।|Pause the batch~বেতন প্রক্রিয়া স্থগিত করুন|Process before closing~বন্ধের আগে চালিয়ে দিন|An unexplained concentration of funds deserves independent confirmation. Suspend the batch and notify finance.~একই হিসাবে এত টাকা যাওয়া যাচাই দরকার। থামিয়ে অর্থ বিভাগকে জানান।
0|9|1|Cloud · alerts@files.example|The shared draft~শেয়ার করা খসড়া|A colleague shares a document after hours.~সহকর্মী রাতে নথি পাঠালেন।|The file title is familiar but the owner is outside your team.~নাম পরিচিত হলেও মালিক দলের বাইরের লোক।|Check with the colleague separately~আলাদাভাবে সহকর্মীকে জিজ্ঞেস করুন|Assume the title proves ownership~নামকেই প্রমাণ ধরুন|Familiar names are easy to copy. Confirm unexpected sharing before opening a file.~পরিচিত নাম নকল করা সহজ। খোলার আগে যাচাই করুন।
1|10|1|https://parking.example|The parking sticker~পার্কিং স্টিকার|A QR code sits on a parking meter.~পার্কিং মিটারে কিউআর কোড।|The sticker covers a different printed code.~স্টিকারের নিচে অন্য কোড।|Use the operator’s published app~পরিচালকের প্রকাশিত অ্যাপ নিন|Choose the top sticker~ওপরের স্টিকার নিন|An overlay suggests possible replacement. Verify the payment channel before paying.~অন্য কোড ঢেকে রাখায় সন্দেহ হয়। টাকা দেওয়ার মাধ্যম যাচাই করুন।
2|5|2|Scholarship board~বৃত্তি বোর্ড|A reserved seat~সংরক্ষিত আসন|A student receives a scholarship guarantee.~শিক্ষার্থী বৃত্তির নিশ্চয়তা পেলেন।|The award depends on a non-refundable processing transfer today.~আজই অফেরতযোগ্য টাকা পাঠালে বৃত্তি মিলবে।|Contact financial aid directly~বৃত্তি দপ্তরে ফোন করুন|Borrow the processing fee~ফি ধার করুন|Guarantees tied to urgent advance fees are unsafe. Ask the institution about official terms.~আগাম ফিতে নিশ্চয়তা ঝুঁকিপূর্ণ। প্রতিষ্ঠানের শর্ত জেনে নিন।
3|16|1|Volunteer~স্বেচ্ছাসেবী|The collection box~অনুদান বাক্স|“We collect blankets for families.”~“আমরা কম্বল সংগ্রহ করি।”|The drop-off address differs from the charity listing.~জমা দেওয়ার ঠিকানা সংস্থার তালিকার সঙ্গে মেলে না।|Confirm with the charity~সংস্থায় নিশ্চিত করুন|Share your home address~বাড়ির ঠিকানা দিন|Verify pickup arrangements to protect your location and donations.~নিজের অবস্থান ও অনুদান সুরক্ষায় সংগ্রহের ব্যবস্থা যাচাই করুন।
4|6|1|Backup storage~ব্যাকআপ সংরক্ষণ|Locked together~একসঙ্গে বন্ধ|Consider losing your only phone.~একমাত্র ফোন হারানোর কথা ভাবুন।|All recovery codes are stored only on that phone.~সব পুনরুদ্ধার কোড শুধু ওই ফোনে আছে।|Make a separate secure offline copy~নিরাপদ আলাদা অফলাইন কপি রাখুন|Keep two files on the phone~ফোনেই দুটি ফাইল রাখুন|Copies on the same device share a failure point. Store recovery material separately.~একই যন্ত্র হারালে দুই কপিই যায়। পুনরুদ্ধারের তথ্য আলাদা রাখুন।
5|2|2|Student council~ছাত্র পরিষদ|The cloned club~নকল ক্লাব|Club members receive a second dues request.~সদস্যরা আবার চাঁদার অনুরোধ পেলেন।|A newly created account copied the club’s entire banner.~নতুন অ্যাকাউন্টে ক্লাবের হুবহু ব্যানার।|Warn members on the original page~মূল পাতায় সতর্ক করুন|Trust the matching artwork~ছবির মিল দেখে বিশ্বাস করুন|A banner does not establish control of a group. Report the duplicate and notify members.~ব্যানার মালিকানা প্রমাণ করে না। নকলটি রিপোর্ট করে সদস্যদের জানান।
`;
const follow = [
  "The owner cannot sign in now~মালিক আর ঢুকতে পারছেন না|A recovery address was replaced~পুনরুদ্ধারের ঠিকানা বদলেছে|Use official account recovery~নিজস্ব পুনরুদ্ধার সেবা নিন|Ask a stranger for help~অপরিচিতকে বলুন|A changed recovery route can lock out the owner. Use the provider’s recovery process and reset MFA.~ঠিকানা বদলে মালিককে আটকানো যায়। সেবাদাতার মাধ্যমে উদ্ধার করে দ্বিতীয় ধাপ ঠিক করুন।",
  "One applicant paid yesterday~একজন গতকাল টাকা দিয়েছেন|The real employer denies the vacancy~আসল প্রতিষ্ঠান পদটি অস্বীকার করেছে|Notify the payment provider now~লেনদেন সেবাদাতাকে এখনই জানান|Pay a refund agent~ফেরত আনার দালালকে দিন|The employer confirms impersonation. Save receipts and dispute directly to avoid a second scam.~প্রতিষ্ঠান নকলের কথা নিশ্চিত করেছে। রসিদ রেখে সরাসরি অভিযোগ করুন।",
  "A dispute agent calls~অভিযোগ নিয়ে ফোন এসেছে|They request a wallet PIN~ওয়ালেট পিন চায়|End the call and reopen the ticket~ফোন রেখে অভিযোগ দেখুন|Read the PIN~পিন বলুন|A PIN authorizes transactions. Never disclose it to a caller.~পিনে লেনদেন হয়। ফোনে কাউকে বলবেন না।",
  "The real director returns the call~আসল পরিচালক ফোন করেছেন|No purchase was approved~কোনো ক্রয় অনুমোদিত হয়নি|Preserve meeting records privately~সভা নথি সুরক্ষায় রাখুন|Publish the footage~ভিডিও প্রকাশ করুন|A denial conflicts with the recording. Restrict evidence to the response team to protect participants.~রেকর্ডের সঙ্গে কথার মিল নেই। নথি কেবল তদন্তকারীকে দিন।",
  "A courier offers insurance~কুরিয়ার বিমার কথা বলে|A personal fee must be paid to cancel pickup~সংগ্রহ বাতিলে ব্যক্তিগত ফি চায়|Open a platform dispute~প্ল্যাটফর্মে অভিযোগ করুন|Send the fee~ফি পাঠান|The fee adds a second loss. Document the demand inside the platform.~ফিতে আরও ক্ষতি হবে। প্ল্যাটফর্মে দাবির নথি রাখুন।",
  "Payroll access is reviewed~বেতন ব্যবস্থার প্রবেশ পরীক্ষা|An inactive contractor edited the file~নিষ্ক্রিয় ঠিকাদার ফাইল বদলেছেন|Revoke access and audit changes~প্রবেশ বাতিল করে পরিবর্তন দেখুন|Delete the history~ইতিহাস মুছুন|Remove stale permissions and preserve the audit trail to identify affected payments.~পুরোনো অনুমতি সরান। ক্ষতি দেখতে ইতিহাস রাখুন।",
  "The duplicate group reacts~নকল দলের প্রতিক্রিয়া|Members are asked to share recovery codes~সদস্যদের পুনরুদ্ধার কোড চায়|Report the group and secure accounts~দল রিপোর্ট করে হিসাব সুরক্ষিত করুন|Post the codes publicly~কোড প্রকাশ করুন|Recovery codes can grant access. Replace disclosed codes and check active devices.~কোড দিয়ে প্রবেশ করা যায়। ফাঁস হওয়া কোড বদলে যন্ত্র দেখুন।",
];
const hints = [
  "Compare the request with a separate record.~অন্য নথির সঙ্গে দাবি মেলান।",
  "Look beyond the page design to its address or permissions.~নকশার বাইরে ঠিকানা বা অনুমতি দেখুন।",
  "Who benefits if you act immediately?~এখনই কাজ করলে লাভ কার?",
  "Watch for pressure or a change of channel.~চাপ বা মাধ্যম বদলের দিকে নজর দিন।",
  "Identify what could give someone else access.~অন্যকে প্রবেশ দিতে পারে কী দেখুন।",
  "Look for a contradiction in the records.~নথির অসঙ্গতি খুঁজুন।",
];
const observations =
  `The message quotes the correct title of the book you ordered.~বার্তায় আপনার অর্ডার করা বইয়ের নাম ঠিক আছে।
The email arrived at 06:30, an hour before the library opened.~পাঠাগার খোলার এক ঘণ্টা আগে সকাল সাড়ে ছয়টায় মেইল এসেছে।
The sender name and invoice number match last month’s statement.~প্রেরকের নাম ও চালান নম্বর গত মাসের সঙ্গে মেলে।
The letter carries the campus seal and names the correct department.~চিঠিতে সিল ও বিভাগের সঠিক নাম আছে।
The survey promises to delete all responses after a week.~এক সপ্তাহ পর সব উত্তর মুছে ফেলার কথা বলা হয়েছে।
Three volunteers you know have shared the same notice.~আপনার পরিচিত তিনজন স্বেচ্ছাসেবী একই বার্তা শেয়ার করেছেন।
The page uses the same blue and white design as the banking app.~ব্যাংক অ্যাপের মতো নীল সাদা নকশা।
The day’s lunch prices match the menu outside.~আজকের দুপুরের দাম বাইরের তালিকার সঙ্গে মেলে।
The banner identifies the correct browser and operating system.~ব্যানারটি ব্রাউজার ও সিস্টেমের সঠিক নাম দেখায়।
The product photos show the fabric from several angles.~পণ্যের ছবিতে বিভিন্ন দিক থেকে কাপড় দেখা যায়।
A sample estimate includes interest and monthly repayments.~নমুনা হিসাবে সুদ ও মাসিক কিস্তি আছে।
The appointment reference contains a mix of letters and numbers.~সাক্ষাতের নম্বরে অক্ষর ও সংখ্যা দুটোই আছে।
The stranger knows the display name attached to the wallet.~অপরিচিত ব্যক্তি ওয়ালেটে দেখানো নাম জানেন।
The interviewer discussed real design tools for twenty minutes.~সাক্ষাৎকারে বিশ মিনিট আসল ডিজাইন সফটওয়্যার নিয়ে কথা হয়েছে।
The festival logo matches posters at the local market.~লোগো স্থানীয় বাজারের পোস্টারের সঙ্গে মেলে।
The two of you have spoken every day for six months.~ছয় মাস ধরে প্রতিদিন কথা হচ্ছে।
The dashboard updates its exchange rate every minute.~ড্যাশবোর্ড প্রতি মিনিটে বিনিময় হার দেখায়।
The group holds a weekly video meeting open to members.~সদস্যদের সাপ্তাহিক ভিডিও সভা হয়।
The agent describes a recent wallet service interruption accurately.~কর্মী সাম্প্রতিক সেবা বিভ্রাট ঠিকভাবে বর্ণনা করেন।
The new profile mentions the school you both attended.~নতুন প্রোফাইলে আপনাদের স্কুলের নাম আছে।
The speaker uses the same nickname as your colleagues.~বক্তা সহকর্মীদের মতোই ডাকনাম ব্যবহার করেন।
The caller knows the model of the router supplied by your provider.~কলকারী আপনার সেবাদাতার রাউটারের মডেল জানেন।
The courier’s uniform color matches the company website.~পোশাকের রং প্রতিষ্ঠানের সাইটের সঙ্গে মেলে।
The buyer accepts the listing price and does not negotiate.~ক্রেতা বিজ্ঞাপনের দামেই রাজি।
The vault is configured to lock after five idle minutes.~ভল্ট পাঁচ মিনিট পর নিজে থেকে বন্ধ হয়।
The phrase passes a minimum length check of sixteen characters.~বাক্যটি ষোলো অক্ষরের দৈর্ঘ্য পরীক্ষায় পাস করে।
The push notification appears inside the real authentication app.~অনুরোধ আসল পরিচয় যাচাই অ্যাপে দেখা যায়।
The primary mailbox was verified earlier this month.~মূল মেইল এ মাসের শুরুতে যাচাই হয়েছে।
The phone is connected to the owner’s home network.~ফোনটি মালিকের বাড়ির নেটওয়ার্কে যুক্ত।
The library schedule says the computer room closes at six.~পাঠাগারের কম্পিউটার কক্ষ ছয়টায় বন্ধ হয়।
Device audit · The owner confirms the new login was not hers.~যন্ত্র নিরীক্ষা · মালিক নিশ্চিত করেছেন নতুন প্রবেশ তাঁর নয়।
Employer directory · No representative uses that wallet.~নিয়োগকর্তার তালিকা · কোনো প্রতিনিধি ওই ওয়ালেট ব্যবহার করেন না।
Register · The shop issued exactly one receipt.~দোকানের খাতা · একটি মাত্র রসিদ।
Roster · The director’s registered meeting ID never joined.~তালিকা · পরিচালকের নিবন্ধিত আইডি সভায় আসেনি।
Dispatch · The buyer demands collection before settlement.~প্রেরণ · হিসাব চূড়ান্ত হওয়ার আগেই ক্রেতা পণ্য চান।
Change register · No employee requested a bank change.~পরিবর্তন নথি · কোনো কর্মী ব্যাংক বদলাতে বলেননি।
The document preview uses your team’s current project colors.~নথির প্রিভিউতে দলের বর্তমান প্রকল্পের রং আছে।
The printed tariff matches the amount on the meter.~ছাপা ভাড়া মিটারের অঙ্কের সঙ্গে মেলে।
The sender includes a photograph of the school building.~প্রেরক বিদ্যালয়ের ভবনের ছবি পাঠিয়েছেন।
The volunteer is wearing a vest with the group’s logo.~স্বেচ্ছাসেবীর পোশাকে দলের লোগো আছে।
The phone uses a screen lock and automatic updates.~ফোনে স্ক্রিন লক ও স্বয়ংক্রিয় আপডেট চালু।
Original ledger · The treasurer confirms all dues are settled.~মূল হিসাব · কোষাধ্যক্ষ জানান সব চাঁদা পরিশোধিত।
`
    .trim()
    .split("\n");
let f = 0;
export const missions: Mission[] = (rows.trim() + "\n" + more.trim())
  .split("\n")
  .map((line, i) => {
    const [m, t, r, source, title, brief, signal, safe, unsafe, why] =
        line.split("|"),
      mode = +m;
    const channel = [0, 1, 2, 2, 3, 3][mode];
    function stage(
      b: string,
      s: string,
      a: string,
      u: string,
      w: string,
      second = false,
    ): Puzzle {
      const log = [
        "Archive · 1 attachment~সংরক্ষণ · ১টি সংযুক্তি",
        "Language · English~ভাষা · ইংরেজি",
        "Status · Delivered~অবস্থা · পৌঁছেছে",
        "Call · 2 minutes~কল · ২ মিনিট",
        "Device · Mobile~যন্ত্র · মোবাইল",
        "Report · PDF~প্রতিবেদন · পিডিএফ",
      ][mode];
      return {
        brief: b,
        evidence: [
          { channel, text: source },
          { channel: second ? 3 : channel, text: s },
          {
            channel: second || mode === 5 ? 3 : channel,
            text: second ? log : observations[i],
          },
          {
            channel: 3,
            text: "UTC · " + num((i % 12) + 8) + ":" + num(10 + i),
          },
        ],
        actions: [a, u],
        hint: hints[mode],
        answer: 0,
        proof: mode === 5 && !second ? [1, 2] : [1],
        risk: second ? 2 : +r,
        why: w,
      };
    }
    const stages = [stage(brief, signal, safe, unsafe, why)];
    if (mode === 5) {
      const [b, s, a, u, w] = follow[f++].split("|");
      stages.push(stage(b, s, a, u, w, true));
    }
    return {
      id: "case-" + num(i + 1),
      mode,
      title,
      topic: +t,
      stages,
      unlock: i === 41 ? 200 : i === 35 ? 100 : 0,
      xp: mode === 5 ? 100 : 50,
    };
  });
