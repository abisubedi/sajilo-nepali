/* Store links for the website (sajilonepali.app) and the book page (/book1).
   googlePublic stays false until the Android app is public on Google Play (closed testing today), so no visitor gets a "not found"
   page. When the owner says Android is live, set it to true: Google Play badges then appear next to every App Store badge
   (Google Play first on Android phones, App Store only on iPhones, both on computers). Never shown on the test site or in the apps. */
window.STORES = {
  apple: "https://apps.apple.com/us/app/sajilo-nepali/id6834950092",
  google: "https://play.google.com/store/apps/details?id=app.sajilonepali",
  googlePublic: false
};
