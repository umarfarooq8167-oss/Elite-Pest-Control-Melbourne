/* EDIT THIS FILE to update every page at once. Type between the quote marks, then save. */
window.SITE = {
  // The email address that quote requests go to.
  email: "info@elitepestcontrolmelbourne.com.au",

  // Your Victorian pest control licence number. Shows in the footer once filled in.
  licence: "",

  // Where the quote form sends requests so they arrive by email without the visitor's own mail app.
  // Leave empty and the form opens the visitor's email or messages app instead.
  formEndpoint: "https://formsubmit.co/ajax/info@elitepestcontrolmelbourne.com.au",

  // Suburbs you cover, separated by commas. Example: "Epping, Craigieburn, Preston"
  suburbs: "Melbourne CBD, Brunswick, Preston, Coburg, Essendon, Footscray, Sunshine, Werribee, Point Cook, Tarneit, Hoppers Crossing, Melton, Sunbury, Craigieburn, Epping, Reservoir, Box Hill, Doncaster, Ringwood, Croydon, Lilydale, Bayswater, Glen Waverley, Dandenong, Berwick, Pakenham, Frankston, Mornington, Brighton, St Kilda, Camberwell, Hawthorn, Eltham, Greensborough, Williamstown, Altona, Armadale, Ashburton, Balwyn, Balwyn North, Bayswater North, Blackburn, Blackburn North, Blackburn South, Boronia, Box Hill North, Box Hill South, Burwood, Burwood East, Canterbury, Croydon Hills, Croydon North, Croydon South, Deepdene, Ferntree Gully, Forest Hill, Glen Iris, Hawthorn East, Heathmont, Kew, Kew East, Kilsyth South, Knoxfield, Kooyong, Lysterfield, Malvern, Malvern East, Mitcham, Mont Albert, Mont Albert North, Nunawading, Prahran, Ringwood East, Ringwood North, Rowville, Sassafras, Scoresby, South Yarra, Surrey Hills, The Basin, Toorak, Upper Ferntree Gully, Vermont, Vermont South, Wantirna, Wantirna South, Warranwood, Windsor, Wonga Park",

  // Suburbs with their own page. Any suburb above that is listed here becomes a link.
  suburbPages: {
    "Altona": "pest-control-altona.html",
    "Armadale": "pest-control-armadale.html",
    "Ashburton": "pest-control-ashburton.html",
    "Balwyn": "pest-control-balwyn.html",
    "Balwyn North": "pest-control-balwyn-north.html",
    "Bayswater": "pest-control-bayswater.html",
    "Bayswater North": "pest-control-bayswater-north.html",
    "Berwick": "pest-control-berwick.html",
    "Blackburn": "pest-control-blackburn.html",
    "Blackburn North": "pest-control-blackburn-north.html",
    "Blackburn South": "pest-control-blackburn-south.html",
    "Boronia": "pest-control-boronia.html",
    "Box Hill": "pest-control-box-hill.html",
    "Box Hill North": "pest-control-box-hill-north.html",
    "Box Hill South": "pest-control-box-hill-south.html",
    "Brighton": "pest-control-brighton.html",
    "Brunswick": "pest-control-brunswick.html",
    "Burwood": "pest-control-burwood.html",
    "Burwood East": "pest-control-burwood-east.html",
    "Camberwell": "pest-control-camberwell.html",
    "Canterbury": "pest-control-canterbury.html",
    "Coburg": "pest-control-coburg.html",
    "Craigieburn": "pest-control-craigieburn.html",
    "Croydon": "pest-control-croydon.html",
    "Croydon Hills": "pest-control-croydon-hills.html",
    "Croydon North": "pest-control-croydon-north.html",
    "Croydon South": "pest-control-croydon-south.html",
    "Dandenong": "pest-control-dandenong.html",
    "Deepdene": "pest-control-deepdene.html",
    "Doncaster": "pest-control-doncaster.html",
    "Eltham": "pest-control-eltham.html",
    "Epping": "pest-control-epping.html",
    "Essendon": "pest-control-essendon.html",
    "Ferntree Gully": "pest-control-ferntree-gully.html",
    "Footscray": "pest-control-footscray.html",
    "Forest Hill": "pest-control-forest-hill.html",
    "Frankston": "pest-control-frankston.html",
    "Glen Iris": "pest-control-glen-iris.html",
    "Glen Waverley": "pest-control-glen-waverley.html",
    "Greensborough": "pest-control-greensborough.html",
    "Hawthorn": "pest-control-hawthorn.html",
    "Hawthorn East": "pest-control-hawthorn-east.html",
    "Heathmont": "pest-control-heathmont.html",
    "Hoppers Crossing": "pest-control-hoppers-crossing.html",
    "Kew": "pest-control-kew.html",
    "Kew East": "pest-control-kew-east.html",
    "Kilsyth South": "pest-control-kilsyth-south.html",
    "Knoxfield": "pest-control-knoxfield.html",
    "Kooyong": "pest-control-kooyong.html",
    "Lilydale": "pest-control-lilydale.html",
    "Lysterfield": "pest-control-lysterfield.html",
    "Malvern": "pest-control-malvern.html",
    "Malvern East": "pest-control-malvern-east.html",
    "Melbourne CBD": "pest-control-melbourne-cbd.html",
    "Melton": "pest-control-melton.html",
    "Mitcham": "pest-control-mitcham.html",
    "Mont Albert": "pest-control-mont-albert.html",
    "Mont Albert North": "pest-control-mont-albert-north.html",
    "Mornington": "pest-control-mornington.html",
    "Nunawading": "pest-control-nunawading.html",
    "Pakenham": "pest-control-pakenham.html",
    "Point Cook": "pest-control-point-cook.html",
    "Prahran": "pest-control-prahran.html",
    "Preston": "pest-control-preston.html",
    "Reservoir": "pest-control-reservoir.html",
    "Ringwood": "pest-control-ringwood.html",
    "Ringwood East": "pest-control-ringwood-east.html",
    "Ringwood North": "pest-control-ringwood-north.html",
    "Rowville": "pest-control-rowville.html",
    "Sassafras": "pest-control-sassafras.html",
    "Scoresby": "pest-control-scoresby.html",
    "South Yarra": "pest-control-south-yarra.html",
    "St Kilda": "pest-control-st-kilda.html",
    "Sunbury": "pest-control-sunbury.html",
    "Sunshine": "pest-control-sunshine.html",
    "Surrey Hills": "pest-control-surrey-hills.html",
    "Tarneit": "pest-control-tarneit.html",
    "The Basin": "pest-control-the-basin.html",
    "Toorak": "pest-control-toorak.html",
    "Upper Ferntree Gully": "pest-control-upper-ferntree-gully.html",
    "Vermont": "pest-control-vermont.html",
    "Vermont South": "pest-control-vermont-south.html",
    "Wantirna": "pest-control-wantirna.html",
    "Wantirna South": "pest-control-wantirna-south.html",
    "Warranwood": "pest-control-warranwood.html",
    "Werribee": "pest-control-werribee.html",
    "Williamstown": "pest-control-williamstown.html",
    "Windsor": "pest-control-windsor.html",
    "Wonga Park": "pest-control-wonga-park.html"
  },


  // Round white badges. Change true to false to hide one you don't offer.
  badges: {
    emergency: true,    // 24/7 emergency service
    service: true,      // Changes to match the pest on each page
    guarantee: true,    // 1 year guarantee
    insured: true,      // Licensed and insured
    priceBeat: true     // 10% price beat on written quotes
  },

  // Google Tag Manager ID. Example: "GTM-ABC1234". Leave empty if you add the tag another way.
  gtm: "GTM-TDDXNLM5"
};
