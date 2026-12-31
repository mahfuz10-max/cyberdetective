import { missions } from "./scenarios";
import { num, type Entry, type Resource } from "./shared";
export const resources: Resource[] = [
  [
    "dncrp",
    "DNCRP · Consumer Complaint Management System~জাতীয় ভোক্তা-অধিকার সংরক্ষণ অধিদপ্তর",
    "https://www.dncrp.com/",
    "Bangladesh · Consumer protection~বাংলাদেশ · ভোক্তা অধিকার",
  ],
  [
    "cirt",
    "BGD e-GOV CIRT",
    "https://www.cirt.gov.bd/",
    "Bangladesh · National cyber alerts and incident guidance~বাংলাদেশ · সাইবার সতর্কবার্তা ও ঘটনা সংক্রান্ত সহায়তা",
  ],
  [
    "bb",
    "Bangladesh Bank~বাংলাদেশ ব্যাংক",
    "https://www.bb.org.bd/",
    "Bangladesh · Banking regulation and consumer information~বাংলাদেশ · ব্যাংকিং নিয়ন্ত্রণ ও গ্রাহক তথ্য",
  ],
  [
    "ftc",
    "Federal Trade Commission",
    "https://consumer.ftc.gov/scams",
    "United States · Consumer scam advice~যুক্তরাষ্ট্র · ভোক্তা প্রতারণা বিষয়ক পরামর্শ",
  ],
  [
    "ncsc",
    "National Cyber Security Centre",
    "https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online",
    "United Kingdom · Everyday online safety~যুক্তরাজ্য · দৈনন্দিন অনলাইন নিরাপত্তা",
  ],
  [
    "owasp",
    "OWASP Top 10",
    "https://owasp.org/www-project-top-ten/",
    "Global · Web application risks~বিশ্ব · ওয়েব অ্যাপের ঝুঁকি",
  ],
  [
    "nice",
    "NIST NICE",
    "https://www.nist.gov/itl/applied-cybersecurity/nice",
    "United States · Cybersecurity careers~যুক্তরাষ্ট্র · সাইবার নিরাপত্তায় পেশা",
  ],
  [
    "watch",
    "Scamwatch",
    "https://www.scamwatch.gov.au/",
    "Australia · Scam awareness and prevention~অস্ট্রেলিয়া · প্রতারণা সচেতনতা ও প্রতিরোধ",
  ],
].map(([id, title, url, body]) => ({ id, title, url, body }));
const categories = `
bb|Mobile financial services~মোবাইল আর্থিক সেবায় প্রতারণা|A false wallet payment is used to extract real money.~ভুয়া লেনদেন দেখিয়ে আসল টাকা নেওয়ার চেষ্টা।|Reconcile every transfer inside your own app.~নিজের অ্যাপে প্রতিটি লেনদেন মিলিয়ে দেখুন।
cirt|Fake customer support~ভুয়া গ্রাহকসেবা|A stranger poses as a support agent to gain device access.~সহায়তাকর্মী সেজে যন্ত্রের নিয়ন্ত্রণ নেওয়ার চেষ্টা।|Initiate contact through the service itself.~সেবার নিজস্ব মাধ্যমেই যোগাযোগ শুরু করুন।
watch|Facebook impersonation~ফেসবুকে পরিচয় নকল|A copied profile exploits trust between friends.~নকল প্রোফাইল বন্ধুদের বিশ্বাসের সুযোগ নেয়।|Limit public profile information and verify new requests.~প্রকাশ্য তথ্য সীমিত রাখুন ও নতুন অনুরোধ যাচাই করুন।
ftc|Marketplace fraud~অনলাইন কেনাবেচায় প্রতারণা|A buyer or seller misrepresents payment or goods.~ক্রেতা বা বিক্রেতা অর্থ বা পণ্য নিয়ে মিথ্যা বলেন।|Use protected checkout and retain the original listing.~সুরক্ষিত পেমেন্ট নিন ও মূল বিজ্ঞাপন রাখুন।
ftc|Fake recruitment~ভুয়া চাকরি|A nonexistent role is used to obtain fees or personal data.~কাল্পনিক পদের নামে টাকা বা তথ্য চাওয়া হয়।|Find vacancies independently on an employer’s site.~প্রতিষ্ঠানের নিজস্ব সাইটে পদ খুঁজুন।
cirt|Scholarship fraud~ভুয়া বৃত্তি|An invented award targets students seeking financial aid.~ভুয়া বৃত্তির ফাঁদে আর্থিক সহায়তাপ্রার্থী শিক্ষার্থীকে ফেলা হয়।|Compare award terms with the school’s published criteria.~প্রতিষ্ঠানের প্রকাশিত শর্ত মিলিয়ে নিন।
bb|OTP deception~ওটিপি প্রতারণা|Someone tries to obtain a single-use authorization code.~অন্য কেউ একবার ব্যবহারযোগ্য অনুমোদন কোড নিতে চায়।|Only approve actions you personally initiated.~শুধু নিজের শুরু করা কাজ অনুমোদন করুন।
watch|Delivery notifications~ভুয়া ডেলিভারি বার্তা|A parcel notice creates urgency to collect a fee.~পার্সেলের অজুহাতে তাড়া দিয়ে টাকা চায়।|Track parcels from your order history.~অর্ডারের তালিকা থেকে পার্সেল দেখুন।
bb|Loan offers~ভুয়া ঋণ|An advance fee is disguised as a lending condition.~অগ্রিম টাকা চাওয়াকে ঋণের শর্ত বলা হয়।|Verify lenders through official regulatory records.~নিয়ন্ত্রকের তালিকায় ঋণদাতা দেখুন।
ncsc|Email, SMS and voice phishing~ইমেইল, এসএমএস ও ফোনে ফিশিং|False messages or calls impersonate trusted services to influence your actions.~বিশ্বস্ত সেবা সেজে বার্তা বা কলের মাধ্যমে সিদ্ধান্তে প্রভাব ফেলা হয়।|Open a known bookmark instead of following unexpected prompts.~অপ্রত্যাশিত নির্দেশ এড়িয়ে নিজের বুকমার্ক খুলুন।
cirt|QR code scams~কিউআর কোড প্রতারণা|A substituted code sends a visitor to an unintended destination.~পাল্টানো কোডে ভিন্ন ঠিকানা খোলে।|Preview the destination before continuing.~এগোনোর আগে ঠিকানা দেখুন।
watch|Romance scams~প্রেমের ফাঁদ|A fabricated relationship builds trust before a financial demand.~টাকার দাবির আগে মিথ্যা সম্পর্কে আস্থা গড়ে তোলা হয়।|Discuss any request for funds with someone you trust.~টাকার দাবি নিয়ে বিশ্বস্ত কারও সঙ্গে কথা বলুন।
ftc|Cryptocurrency fraud~ক্রিপ্টোকারেন্সি প্রতারণা|An invented trading service solicits hard-to-reverse payments.~ভুয়া লেনদেন সেবা ফেরত পাওয়া কঠিন এমন অর্থ চায়।|Reject guaranteed crypto returns and recovery offers.~নিশ্চিত লাভ ও অর্থ উদ্ধারের প্রস্তাব এড়ান।
watch|Investment fraud~ভুয়া বিনিয়োগ|Misleading promises conceal investment risk or theft.~মিথ্যা প্রতিশ্রুতিতে ঝুঁকি বা চুরি আড়াল করা হয়।|Check registration outside the promoter’s materials.~প্রচারকের বাইরে নিবন্ধন যাচাই করুন।
cirt|Business email fraud~ব্যবসায়িক ইমেইল জালিয়াতি|A false business instruction redirects an authorized payment.~ভুয়া নির্দেশে প্রতিষ্ঠানের অর্থ অন্যত্র পাঠানো হয়।|Require two approvals for bank detail changes.~ব্যাংক তথ্য বদলে দুজনের অনুমোদন নিন।
ftc|Identity theft~পরিচয় চুরি|Personal details are used without consent to act as someone else.~অনুমতি ছাড়া তথ্য নিয়ে অন্যের পরিচয় ধারণ করা হয়।|Share only necessary details with verified recipients.~যাচাইকৃত প্রাপককে শুধু প্রয়োজনীয় তথ্য দিন।
watch|Fake charities~ভুয়া দাতব্য সংস্থা|A false appeal diverts donations from their intended beneficiaries.~ভুয়া আবেদনে প্রকৃত প্রাপক অনুদান হারান।|Donate through a charity’s verified channel.~সংস্থার যাচাইকৃত মাধ্যমে দান করুন।
cirt|AI impersonation and deepfakes~এআই ও ডিপফেক দিয়ে পরিচয় নকল|Generated voice or video can simulate a familiar person.~কৃত্রিম কণ্ঠ বা ভিডিও পরিচিত ব্যক্তির মতো শোনায় বা দেখায়।|Confirm sensitive requests independently, even on video.~ভিডিওতেও স্পর্শকাতর দাবি আলাদাভাবে যাচাই করুন।
ftc|Lottery and prize scams~লটারি ও পুরস্কার প্রতারণা|Unsolicited winnings are used to demand advance fees.~অযাচিত পুরস্কারের লোভে অগ্রিম ফি আদায় করা হয়।|Keep a record of draws you actually enter.~যেসব প্রতিযোগিতায় অংশ নেন তার তালিকা রাখুন।
`;
const examples =
  `A tea seller gets a fake cash-in receipt.~চা বিক্রেতা ভুয়া জমার রসিদ পেলেন।|Missing balance change, unusual refund route~ব্যালান্স অপরিবর্তিত, অস্বাভাবিক ফেরত পথ|Pause and dispute with the provider.~থামুন ও সেবায় অভিযোগ করুন।
A supposed technician calls during dinner.~রাতের খাবারের সময় তথাকথিত কর্মীর ফোন।|Unsolicited diagnosis, device access requests~অযাচিত সমস্যা নির্ণয়, নিয়ন্ত্রণ চাওয়া|Disconnect and revoke any access granted.~সংযোগ কেটে অনুমতি সরান।
An aunt receives messages from two identical profiles.~খালা একই রকম দুই প্রোফাইলের বার্তা পেলেন।|New account, secrecy, money requests~নতুন হিসাব, গোপনীয়তা, টাকা দাবি|Alert the real person privately.~আসল মানুষকে ব্যক্তিগতভাবে জানান।
A seller redirects an order to private chat.~বিক্রেতা অর্ডার ব্যক্তিগত চ্যাটে নিলেন।|Off-platform deals, pressure to prepay~সাইটের বাইরে চুক্তি ও অগ্রিম চাপ|Keep the listing and open a dispute.~বিজ্ঞাপন রেখে অভিযোগ করুন।
A graduate is offered paid training with a deposit.~স্নাতককে জামানতে প্রশিক্ষণের প্রস্তাব।|No interview, mandatory fees~সাক্ষাৎকার নেই, বাধ্যতামূলক ফি|Report the listing to the job board.~চাকরির সাইটে রিপোর্ট করুন।
A student wins aid without applying.~আবেদন ছাড়াই বৃত্তি পেলেন শিক্ষার্থী।|Guaranteed awards, unclear eligibility~নিশ্চিত পুরস্কার, অস্পষ্ট যোগ্যতা|Ask the school to confirm the award.~শিক্ষাপ্রতিষ্ঠানে যাচাই করুন।
A caller claims a code cancels a transfer.~ফোনে বলা হলো কোড দিলে লেনদেন বাতিল হবে।|Unrequested codes, repeated calls~অযাচিত কোড, বারবার কল|Deny prompts and review recent activity.~অনুরোধ নাকচ করে কার্যকলাপ দেখুন।
A text claims a package lacks postage.~এসএমএসে বলে ডাকমাশুল বাকি।|Unexpected surcharge or address form~অযাচিত ফি বা ঠিকানার ফর্ম|Check with the seller before paying.~দেওয়ার আগে বিক্রেতাকে জিজ্ঞেস করুন।
A borrower receives an instant credit promise.~ঋণগ্রহীতাকে তাৎক্ষণিক ঋণের প্রতিশ্রুতি।|No checks, money before approval~যাচাই নেই, আগে টাকা|Stop contact and preserve payment records.~যোগাযোগ বন্ধ করে রসিদ রাখুন।
An SMS asks a reader to restore mail access.~এসএমএসে মেইল ফিরিয়ে নিতে বলে।|Unexpected link, urgent account warning~অচেনা লিংক ও জরুরি সতর্কতা|Report the message and use official recovery if needed.~বার্তা রিপোর্ট করুন, প্রয়োজনে নিজস্ব উদ্ধার সেবা নিন।
A poster’s scan opens an unrelated shop.~পোস্টার স্ক্যানে অন্য দোকান খোলে।|Covered codes, unfamiliar checkout~ঢাকা কোড, অচেনা পেমেন্ট|Exit and tell the venue.~বন্ধ করে কর্তৃপক্ষকে জানান।
An online friend needs a sudden medical loan.~অনলাইন বন্ধুর হঠাৎ চিকিৎসা ঋণ দরকার।|Isolation, urgency, repeated emergencies~বিচ্ছিন্নতা, তাড়া, বারবার বিপদ|Stop sending funds and seek independent help.~টাকা পাঠানো বন্ধ করে নিরপেক্ষ সহায়তা নিন।
A coin app demands a fee for every action.~কয়েন অ্যাপে সব কাজেই ফি।|Blocked withdrawals, escalating fees~টাকা তোলা বন্ধ, বাড়তি ফি|Save receipts and report the platform.~রসিদ রেখে সাইট রিপোর্ট করুন।
A group advertises risk-free dividends.~দল ঝুঁকিহীন লভ্যাংশ ঘোষণা করে।|Guaranteed yield, recruitment bonuses~নিশ্চিত লাভ, সদস্য আনলে বোনাস|Avoid deposits and consult a regulator.~জমা এড়িয়ে নিয়ন্ত্রকের পরামর্শ নিন।
Payroll receives a last-minute account switch.~বেতন বিভাগ শেষ মুহূর্তে হিসাব বদলের অনুরোধ পায়।|Unusual recipient, bypassed checks~অচেনা প্রাপক, যাচাই বাদ|Freeze the change and alert finance.~পরিবর্তন আটকে অর্থ বিভাগকে জানান।
A survey requests a national ID photo.~জরিপে জাতীয় পরিচয়পত্রের ছবি চায়।|Excessive data collection~অতিরিক্ত তথ্য সংগ্রহ|Notify the issuer if records were shared.~তথ্য দিলে ইস্যুকারীকে জানান।
A fundraiser copies a relief group’s logo.~তহবিল সংগ্রহে ত্রাণ সংস্থার লোগো নকল।|Missing registration, personal accounts~নিবন্ধন নেই, ব্যক্তিগত হিসাব|Inform the real charity about misuse.~আসল সংস্থাকে অপব্যবহার জানান।
A relative’s recorded voice requests a loan.~আত্মীয়ের রেকর্ড করা কণ্ঠে ধার চায়।|Refuses callback, asks for secrecy~ফেরত কল নিতে নারাজ, গোপন রাখতে বলে|Call back on a known number.~পরিচিত নম্বরে ফেরত ফোন করুন।
A resort offers a free trip with a booking fee.~রিসোর্ট বুকিং ফিতে বিনা খরচে ভ্রমণ দিচ্ছে।|Unentered draw, payment deadline~অংশ না নেওয়া লটারি, টাকার সময়সীমা|Ignore the demand and report it.~দাবি উপেক্ষা করে রিপোর্ট করুন।
`
    .trim()
    .split("\n");
export const scams: Entry[] = categories
  .trim()
  .split("\n")
  .map((row, i) => {
    const [ref, title, body, prevent] = row.split("|");
    const m = missions.find((x) => x.topic === i && x.stages[0].risk !== 0)!;
    const [example, signs, response] = examples[i].split("|");
    return {
      id: "scam-" + num(i),
      title,
      ref,
      body,
      prevent,
      example,
      signs,
      response,
      mission: m.id,
      review: "2026-12-31",
    };
  });
