/**
 * Structured city-by-category demonstration records (fictional/illustrative sample names only).
 * Format per entry: [name, neighborhood, profileTier, optionalExtraTags]
 * profileTier controls realistic facility variance:
 *   'A' = comprehensive sample (8/8 or 7/8 facilities, status: 'available')
 *   'B' = strong step-free sample (6/8 facilities, status: 'available')
 *   'C' = partially confirmed sample (4–5/8 facilities, limited/unknown mix, status: 'partial')
 *   'D' = confirmation needed sample (mixed unknown/limited, status: 'needed')
 *   'E' = minimal info sample (mostly unknown, status: 'unknown')
 */

export const CITY_META = {
  Chennai: { state: 'Tamil Nadu', pinPrefix: '600', phoneCode: '44' },
  Bangalore: { state: 'Karnataka', pinPrefix: '560', phoneCode: '80' },
  Hyderabad: { state: 'Telangana', pinPrefix: '500', phoneCode: '40' },
  Mumbai: { state: 'Maharashtra', pinPrefix: '400', phoneCode: '22' },
  Coimbatore: { state: 'Tamil Nadu', pinPrefix: '641', phoneCode: '422' },
  Delhi: { state: 'Delhi NCR', pinPrefix: '110', phoneCode: '11' },
  Pune: { state: 'Maharashtra', pinPrefix: '411', phoneCode: '20' },
  Kochi: { state: 'Kerala', pinPrefix: '682', phoneCode: '484' },
  Kolkata: { state: 'West Bengal', pinPrefix: '700', phoneCode: '33' },
  Jaipur: { state: 'Rajasthan', pinPrefix: '302', phoneCode: '141' },
};

export const CITY_PLACE_SEEDS = {
  Chennai: {
    hotels: [
      ['Coromandel Crest Residency', 'Guindy', 'A', ['Roll-in suites', 'Lowered check-in']],
      ['Marina Breeze Grand Hotel', 'Mylapore', 'A', ['Step-free lobby', 'Voice lifts']],
      ['Adyar Pavilion Suites', 'Adyar', 'A', ['Wide corridors', 'Accessible valet']],
      ['Velachery Horizon Inn', 'Velachery', 'B', ['Level entrance', 'Grab-rail suites']],
      ['Nungambakkam Courtyard Stay', 'Nungambakkam', 'B', ['Garden terrace', 'Braille lifts']],
      ['T. Nagar Blossom Hotel', 'T. Nagar', 'C', ['Central location', 'Confirm room door']],
      ['OMR Bayview Business Hotel', 'Sholinganallur', 'A', ['Airport shuttle', 'Quiet rooms']],
      ['Egmore Heritage Townhouse', 'Egmore', 'D', ['Heritage steps check', 'Enquire ahead']],
    ],
    hospitals: [
      ['Kaveri Care Multispecialty Hospital', 'Greams Road', 'A', ['Patient escorts', 'Wide OPD lifts']],
      ['Adyar Crescent Medical Centre', 'Adyar', 'A', ['Step-free drop-off', 'Wheelchair loan']],
      ['Apollo Link Diagnostics & Care', 'Alwarpet', 'A', ['Tactile signage', 'Priority bays']],
      ['Anna Nagar Wellness Hospital', 'Anna Nagar', 'B', ['Sloped entry ramp', 'Dual lifts']],
      ['Porur Horizon Heart Institute', 'Porur', 'A', ['24h assistance', 'Spacious ER']],
      ['Tambaram Community Health Campus', 'Tambaram', 'B', ['Ramp + Lift', 'Ground pharmacy']],
      ['Mylapore Lotus Day Clinic', 'Mylapore', 'C', ['Main lift ready', 'Check parking']],
      ['Velachery Prime Ortho & Rehab', 'Velachery', 'B', ['Hydro-therapy ramp', 'Wide doors']],
    ],
    restaurants: [
      ['Deccan Filter & Feast', 'Mylapore', 'A', ['Single-level dining', 'Pedestal tables']],
      ['Besant Coastal Kitchen', 'Besant Nagar', 'A', ['Step-free terrace', 'Wide aisles']],
      ['Nungambakkam Olive Courtyard', 'Nungambakkam', 'B', ['Outdoor deck', 'Accessible restroom']],
      ['T. Nagar Saffron Tiffin House', 'T. Nagar', 'B', ['Smooth flooring', 'Helpful staff']],
      ['Alwarpet Garden Bistro', 'Alwarpet', 'A', ['Valet drop-off', 'Calm acoustics']],
      ['Adyar Tamarind Table', 'Adyar', 'C', ['Low threshold check', 'Ground seating']],
      ['Anna Nagar Roast & Brew', 'Anna Nagar', 'B', ['Wide glass doors', 'Knee-clearance']],
      ['Kilpauk Heritage Café', 'Kilpauk', 'D', ['Verify portable ramp']],
    ],
    'shopping-malls': [
      ['Velachery Grand Atrium Mall', 'Velachery', 'A', ['Panoramic lifts', 'Mobility loan']],
      ['Expressway Central Galleria', 'Royapettah', 'A', ['Family washrooms', 'Clear walkways']],
      ['Vadapalani Skylight Mall', 'Vadapalani', 'A', ['Basement priority bays', 'Escalator + Lift']],
      ['OMR Marina Retail Arcade', 'Thoraipakkam', 'B', ['Wide concourses', 'Rest benches']],
      ['Anna Nagar Meridian Plaza', 'Anna Nagar', 'B', ['Step-free atrium', 'Tactile strips']],
      ['T. Nagar Silk & Craft Arcade', 'T. Nagar', 'E', ['Survey needed']],
    ],
    'tourist-attractions': [
      ['Marina Promenade Viewing Deck', 'Marina Beach', 'A', ['Accessible pathway', 'Seated views']],
      ['Guindy Nature & Butterfly Trail', 'Guindy', 'B', ['Smooth main loop', 'Shaded benches']],
      ['Egmore Civic Heritage Museum', 'Egmore', 'C', ['Ground ramp ready', 'Upper wing check']],
      ['Besant Seaside Cultural Walk', 'Besant Nagar', 'B', ['Level walkway', 'Evening lighting']],
      ['Mylapore Arts & Craft Pavilion', 'Mylapore', 'C', ['Courtyard flat', 'Washroom note']],
      ['Pulicat Interpretive Centre', 'Ennore Road', 'D', ['Call ahead advised']],
    ],
    'railway-stations': [
      ['Chennai Central Rail Terminus', 'Park Town', 'A', ['Battery buggy', 'Platform lifts']],
      ['Egmore Heritage Rail Junction', 'Egmore', 'B', ['Ramps at Gate 1', 'Assistance desk']],
      ['Guindy Metro & Rail Interchange', 'Guindy', 'A', ['Tactile paving', 'Wide fare gates']],
      ['Tambaram Suburban Hub', 'Tambaram', 'B', ['Footbridge lift', 'Low ticket counter']],
      ['Koyambedu Metro Transit Hub', 'Koyambedu', 'A', ['Level boarding', 'Elevator banks']],
    ],
    airports: [
      ['Chennai International Terminal (T2)', 'Meenambakkam', 'A', ['PRMS escort desk', 'Ambulift ready']],
      ['Chennai Domestic Departure Terminal', 'Meenambakkam', 'A', ['Tactile guide path', 'Priority lanes']],
    ],
    'educational-institutions': [
      ['Guindy Institute of Technology Library', 'Guindy', 'A', ['Adjustable desks', 'Hearing loop']],
      ['Madras Coastal Science Commons', 'Kotturpuram', 'A', ['Sweeping ramp', 'Lift to stacks']],
      ['Nungambakkam Humanities College', 'Nungambakkam', 'B', ['Ground seminar hall', 'Wide doors']],
      ['Anna Nagar Public Reading Hub', 'Anna Nagar', 'B', ['Quiet study pods', 'Step-free entry']],
      ['Adyar Fine Arts Studio Campus', 'Adyar', 'C', ['Studio lift partial']],
      ['T. Nagar Commerce Academy', 'T. Nagar', 'D', ['Verify floor access']],
    ],
    'public-parks': [
      ['Semmozhi Botanical Sensory Park', 'Teynampet', 'A', ['Smooth resin loop', 'Shaded pergola']],
      ['Anna Nagar Tower Gardens', 'Anna Nagar', 'B', ['Paved jogging track', 'Armrest benches']],
      ['Nageswara Rao Inclusive Park', 'Mylapore', 'B', ['Flat stone walk', 'Morning calm']],
      ['Panagal Blossom Promenade', 'T. Nagar', 'C', ['Check kerb slopes']],
      ['Adyar Eco-Walkway & Plaza', 'Adyar', 'A', ['Boardwalk ramp', 'Rest pavilions']],
      ['Besant Breeze Point Park', 'Besant Nagar', 'E', ['Pending survey']],
    ],
    'public-facilities': [
      ['Anna Centenary Civic Library', 'Kotturpuram', 'A', ['Braille section', 'Dual bank lifts']],
      ['Chennai Head Post & Citizen Centre', 'Mount Road', 'B', ['Ramp + help desk', 'Low counters']],
      ['Ripon Civic Services Annex', 'Park Town', 'C', ['Side entry ramp', 'Confirm lift']],
      ['Adyar Community Wellness Hall', 'Adyar', 'B', ['Single-level hall', 'Wide washroom']],
      ['Velachery Municipal Service Kiosk', 'Velachery', 'C', ['Counter accessible']],
    ],
  },

  Bangalore: {
    hotels: [
      ['Cubbon Serenity Grand Hotel', 'MG Road', 'A', ['Lowered reception', 'Roll-in shower']],
      ['Indiranagar Canopy Suites', 'Indiranagar', 'A', ['Step-free lounge', 'Voice lifts']],
      ['Whitefield Horizon Business Stay', 'Whitefield', 'A', ['Shuttle ramp', 'Wide suites']],
      ['Koramangala Courtyard Residency', 'Koramangala', 'B', ['Flat lobby', 'Accessible valet']],
      ['Jayanagar Garden Boutique Inn', 'Jayanagar', 'B', ['Quiet rooms', 'Grab-rail bath']],
      ['Hebbal Lakeside Tower Hotel', 'Hebbal', 'A', ['Panoramic lifts', 'Spacious parking']],
      ['Malleshwaram Heritage Lodge', 'Malleshwaram', 'D', ['Steps check advised']],
    ],
    hospitals: [
      ['Surya Horizon Medical Centre', 'Indiranagar', 'A', ['Covered drop-off', 'Wheelchair loan']],
      ['Bannerghatta Care Multispecialty', 'Bannerghatta Rd', 'A', ['24h ramp + lift', 'Priority ER']],
      ['Whitefield Wellness Hospital', 'Whitefield', 'A', ['Wide OPD aisles', 'Tactile signage']],
      ['Jayanagar Heart & Spine Centre', 'Jayanagar', 'B', ['Dual lifts', 'Quiet waiting']],
      ['Hebbal Regional Care Campus', 'Hebbal', 'B', ['Ground pharmacy', 'Assistance desk']],
      ['Koramangala Family Day Clinic', 'Koramangala', 'C', ['Parking check']],
    ],
    restaurants: [
      ['Indiranagar Terracotta Bistro', 'Indiranagar', 'A', ['Pedestal tables', 'Step-free terrace']],
      ['Koramangala Roast & Leaf Café', 'Koramangala', 'A', ['Flush flooring', 'Wide aisles']],
      ['MG Road Skyward Dining Room', 'MG Road', 'A', ['Lift to dining', 'Braille menu']],
      ['Church Street Blossom Bakery', 'Church Street', 'B', ['Level entry', 'Helpful staff']],
      ['Jayanagar South Filter Table', 'Jayanagar', 'B', ['Ground floor only', 'Wide doorway']],
      ['Whitefield Courtyard Kitchen', 'Whitefield', 'A', ['Garden ramps', 'Accessible toilet']],
      ['Malleshwaram Heritage Tiffin', 'Malleshwaram', 'C', ['Low front step']],
      ['HSR Layout Green Bowl Café', 'HSR Layout', 'B', ['Automatic doors', 'Open seating']],
    ],
    'shopping-malls': [
      ['Whitefield Aurora Galleria', 'Whitefield', 'A', ['Mobility scooters', 'Wide lifts']],
      ['MG Road Central Atrium', 'MG Road', 'A', ['Tactile tiles', 'Armrest benches']],
      ['Koramangala Forum Pavilion', 'Koramangala', 'B', ['Family washrooms', 'Drop-off lane']],
      ['Yeshwanthpur Skylight Mall', 'Yeshwanthpur', 'A', ['Level parking', 'Multiple lifts']],
      ['Bannerghatta Promenade Mall', 'Bannerghatta Rd', 'B', ['Wide food court', 'Lift access']],
      ['Malleshwaram Arcade Commons', 'Malleshwaram', 'C', ['Peak lift waits']],
    ],
    'tourist-attractions': [
      ['Cubbon Park Heritage Trail', 'Cubbon Park', 'A', ['Smooth pathways', 'Shaded rests']],
      ['Lalbagh Glasshouse Promenade', 'Lalbagh', 'B', ['Buggy service', 'Level approaches']],
      ['Indiranagar Design & Art Gallery', 'Indiranagar', 'A', ['Ramp + Lift', 'Audio guides']],
      ['Ulsoor Lake Viewing Walk', 'Ulsoor', 'B', ['Wide walkway', 'Seated views']],
      ['Vidhana Civic Overlook Plaza', 'CBD', 'C', ['Confirm entry gate']],
    ],
    'railway-stations': [
      ['KSR Bangalore City Junction', 'Majestic', 'A', ['Battery carts', 'Platform lifts']],
      ['Central Violet Metro Interchange', 'MG Road', 'A', ['Tactile paving', 'Wide fare gates']],
      ['Yeshwanthpur Rail Terminus', 'Yeshwanthpur', 'B', ['Ramps at Gate A', 'Lift bank']],
      ['Baiyappanahalli Metro Hub', 'Baiyappanahalli', 'A', ['Level boarding', 'Assistance desk']],
    ],
    airports: [
      ['Kempegowda Terminal 1 (Domestic)', 'Devanahalli', 'A', ['Sensory room', 'Ambulift support']],
      ['Kempegowda Terminal 2 (Garden)', 'Devanahalli', 'A', ['Step-free paths', 'Escort service']],
    ],
    'educational-institutions': [
      ['Bangalore Science Learning Commons', 'Malleshwaram', 'A', ['Sweeping ramp', 'Quiet pods']],
      ['Whitefield Tech Library & Lab', 'Whitefield', 'A', ['Adjustable desks', 'Lift access']],
      ['Jayanagar Arts & Media Campus', 'Jayanagar', 'B', ['Ground hall access', 'Wide doors']],
      ['Koramangala Civic Study Centre', 'Koramangala', 'C', ['Lower hall lift note']],
      ['Indiranagar Language Academy', 'Indiranagar', 'D', ['Enquire on studio']],
    ],
    'public-parks': [
      ['Cubbon Blossom Inclusive Grove', 'CBD', 'A', ['Smooth resin path', 'Accessible toilet']],
      ['Lalbagh Lavender Border Loop', 'South End', 'A', ['Wide gentle paths', 'Rest benches']],
      ['Sankey Lakefront Walkway', 'Sadashivanagar', 'B', ['Flat loop path', 'Morning shade']],
      ['HSR Sector 2 Green Plaza', 'HSR Layout', 'B', ['Step-free gate', 'Smooth paving']],
      ['Indiranagar Defence Colony Park', 'Indiranagar', 'C', ['Narrow side gate']],
      ['Jayanagar 4th Block Garden', 'Jayanagar', 'B', ['Accessible benches', 'Ramp entry']],
    ],
    'public-facilities': [
      ['State Central Reading Library', 'Cubbon Park', 'A', ['Braille desk', 'Wide ramp']],
      ['Indiranagar Civic Citizen Hub', 'Indiranagar', 'B', ['Low service counter', 'Drop-off bay']],
      ['Jayanagar Post & Telecom Centre', 'Jayanagar', 'C', ['Ramp available', 'Check toilet']],
      ['Koramangala Community Arts Hall', 'Koramangala', 'A', ['Hearing loop', 'Level stage']],
    ],
  },

  Hyderabad: {
    hotels: [
      ['Banjara Crest Grand Hotel', 'Banjara Hills', 'A', ['Roll-in suites', 'Valet drop-off']],
      ['HITEC Horizon Suites', 'HITEC City', 'A', ['Voice lifts', 'Wide doors']],
      ['Jubilee Courtyard Residency', 'Jubilee Hills', 'A', ['Step-free lobby', 'Quiet wing']],
      ['Begumpet Lakeview Business Inn', 'Begumpet', 'B', ['Ramped entry', 'Lift access']],
      ['Gachibowli Serenity Towers', 'Gachibowli', 'A', ['Priority parking', 'Grab-rail bath']],
    ],
    hospitals: [
      ['Deccan Pearl Care Hospital', 'Banjara Hills', 'A', ['Patient escorts', 'Dual lifts']],
      ['HITEC Lifecare Medical Campus', 'Madhapur', 'A', ['24h assistance', 'Wheelchair loan']],
      ['Secunderabad Health & Rehab Hub', 'Secunderabad', 'B', ['Ramp + Lift', 'Wide corridors']],
      ['Gachibowli Horizon Diagnostics', 'Gachibowli', 'A', ['Step-free ER', 'Priority bays']],
      ['Somajiguda Lotus Clinic', 'Somajiguda', 'C', ['Confirm parking']],
    ],
    restaurants: [
      ['Jubilee Courtyard Spice Table', 'Jubilee Hills', 'A', ['Single-level', 'Wide aisles']],
      ['Banjara Olive & Saffron Bistro', 'Banjara Hills', 'A', ['Pedestal seating', 'Accessible WC']],
      ['Madhapur Brew & Garden Café', 'Madhapur', 'B', ['Outdoor deck', 'Flush paving']],
      ['Gachibowli Terrace Kitchen', 'Gachibowli', 'A', ['Drop-off ramp', 'Calm lighting']],
      ['Begumpet Nizam Dining Hall', 'Begumpet', 'C', ['Low threshold step']],
      ['Secunderabad Classic Tiffin', 'Secunderabad', 'B', ['Ground seating', 'Staff help']],
    ],
    'shopping-malls': [
      ['HITEC Meridian Galleria', 'Madhapur', 'A', ['Panoramic lifts', 'Scooter loan']],
      ['Banjara Atrium Mall', 'Banjara Hills', 'A', ['Family washrooms', 'Wide walkways']],
      ['Kukatpally Skylight Commons', 'Kukatpally', 'B', ['Basement lifts', 'Rest benches']],
      ['Punjagutta Central Plaza', 'Punjagutta', 'B', ['Step-free doors', 'Clear signs']],
      ['Gachibowli Retail Promenade', 'Gachibowli', 'A', ['Priority parking', 'Flat corridors']],
    ],
    'tourist-attractions': [
      ['Hussain Sagar Accessible Promenade', 'Necklace Road', 'A', ['Smooth lake path', 'Seated views']],
      ['Shilparamam Craft Walkway', 'Madhapur', 'C', ['Main loop flat', 'Check side stalls']],
      ['Salar Civic Museum Annex', 'Dar-ul-Shifa', 'B', ['Lift to galleries', 'Loan wheelchairs']],
      ['Golconda Outer Interpretive Plaza', 'Golconda', 'D', ['Upper fort stepped']],
      ['KBR Sensory Trail & Entry', 'Jubilee Hills', 'B', ['Wide outer path', 'Benches']],
    ],
    'railway-stations': [
      ['Secunderabad Rail Junction', 'Secunderabad', 'A', ['Battery buggy', 'Platform lifts']],
      ['Hyderabad Deccan (Nampally)', 'Nampally', 'B', ['Front ramp', 'Assistance desk']],
      ['Ameerpet Metro Interchange', 'Ameerpet', 'A', ['Tactile tiles', 'Wide fare gates']],
      ['HITEC City Metro Terminal', 'Madhapur', 'A', ['Level boarding', 'Elevator banks']],
    ],
    airports: [
      ['Rajiv Gandhi International Terminal', 'Shamshabad', 'A', ['PRMS lounge', 'Ambulift ready']],
      ['Begumpet Civic Aviation Annex', 'Begumpet', 'C', ['Confirm gate access']],
    ],
    'educational-institutions': [
      ['Gachibowli Learning Commons', 'Gachibowli', 'A', ['Adjustable desks', 'Hearing loop']],
      ['Banjara Public Design Library', 'Banjara Hills', 'A', ['Sweeping ramp', 'Lift access']],
      ['Secunderabad Science Academy', 'Secunderabad', 'B', ['Ground labs', 'Wide doorway']],
      ['Madhapur Digital Skills Hub', 'Madhapur', 'B', ['Automatic entry', 'Quiet room']],
    ],
    'public-parks': [
      ['Necklace Road Blossom Park', 'Tank Bund', 'A', ['Wide lake walk', 'Accessible WC']],
      ['KBR Inclusive Morning Loop', 'Jubilee Hills', 'B', ['Paved track', 'Shaded pergola']],
      ['Durgam Cheruvu Boardwalk Park', 'Madhapur', 'A', ['Gentle ramps', 'Viewing deck']],
      ['Indira Park Central Promenade', 'Lower Tank Bund', 'C', ['Check south gate']],
    ],
    'public-facilities': [
      ['Afzalgunj State Central Library', 'Afzalgunj', 'B', ['Ramped entry', 'Reading desk']],
      ['Madhapur Citizen Service Centre', 'Madhapur', 'A', ['Low counters', 'Step-free parking']],
      ['Banjara Community Arts Pavilion', 'Banjara Hills', 'A', ['Level auditorium', 'Hearing loop']],
      ['Secunderabad Head Post Office', 'Secunderabad', 'C', ['Side ramp check']],
    ],
  },

  Mumbai: {
    hotels: [
      ['Marine Promenade Grand Hotel', 'Nariman Point', 'A', ['Roll-in suites', 'Lowered desk']],
      ['Bandra Kurla Crest Suites', 'BKC', 'A', ['Voice lifts', 'Wide corridors']],
      ['Juhu Shoreline Serenity Stay', 'Juhu', 'A', ['Beach ramp view', 'Valet drop-off']],
      ['Powai Lakeside Business Hotel', 'Powai', 'A', ['Step-free lobby', 'Grab-rail bath']],
      ['Colaba Courtyard Boutique Inn', 'Colaba', 'C', ['Heritage entry note']],
      ['Andheri West Horizon Hotel', 'Andheri West', 'B', ['Airport shuttle', 'Accessible WC']],
    ],
    hospitals: [
      ['Parel Horizon Multispecialty', 'Lower Parel', 'A', ['24h assistance', 'Dual bank lifts']],
      ['Bandra Care & Rehab Institute', 'Bandra West', 'A', ['Covered drop-off', 'Wheelchair loan']],
      ['Powai Medical Commons', 'Powai', 'A', ['Priority bays', 'Wide OPD corridors']],
      ['Andheri Crest Wellness Centre', 'Andheri East', 'B', ['Ramp + Lift', 'Ground pharmacy']],
      ['Dadar Community Day Clinic', 'Dadar', 'C', ['Verify parking width']],
    ],
    restaurants: [
      ['Bandra Breeze Courtyard Bistro', 'Bandra West', 'A', ['Single-level', 'Pedestal tables']],
      ['BKC Atelier Dining Room', 'BKC', 'A', ['Lift access', 'Calm acoustics']],
      ['Juhu Coastal Veranda Café', 'Juhu', 'B', ['Smooth terrace', 'Accessible WC']],
      ['Powai Lakeside Roast House', 'Powai', 'A', ['Flush doorway', 'Wide aisles']],
      ['Lower Parel Spice Pavilion', 'Lower Parel', 'B', ['Drop-off bay', 'Staff support']],
      ['Colaba Heritage Tea Room', 'Colaba', 'D', ['Threshold step check']],
    ],
    'shopping-malls': [
      ['Lower Parel Skylight Commons', 'Lower Parel', 'A', ['Panoramic lifts', 'Mobility loan']],
      ['BKC Aurora Luxury Galleria', 'BKC', 'A', ['Tactile tiles', 'Family washrooms']],
      ['Malad Meridian Atrium Mall', 'Malad West', 'A', ['Priority basement bays', 'Wide walkways']],
      ['Ghatkopar Central Pavilion', 'Ghatkopar', 'B', ['Metro link lift', 'Rest benches']],
      ['Kurla Grand Promenade Mall', 'Kurla', 'A', ['Multiple lifts', 'Wide food court']],
      ['Andheri West Boutique Arcade', 'Andheri West', 'C', ['Confirm upper lift']],
    ],
    'tourist-attractions': [
      ['Marine Drive Sunset Walkway', 'Marine Drive', 'A', ['Smooth wide path', 'Seated sea view']],
      ['Worli Waterfront Viewing Deck', 'Worli', 'A', ['Gentle ramps', 'Accessible WC']],
      ['Kala Ghoda Contemporary Gallery', 'Fort', 'B', ['Ramped entry', 'Lift to floors']],
      ['Powai Lake Promenade Trail', 'Powai', 'B', ['Paved track', 'Evening lighting']],
      ['Colaba Seafront Interpretive Walk', 'Colaba', 'C', ['Crowd check advised']],
    ],
    'railway-stations': [
      ['Chhatrapati Shivaji Terminus Hub', 'Fort', 'B', ['Ramps at Annex', 'Battery buggy']],
      ['Dadar Central Interchange', 'Dadar', 'B', ['Platform lifts', 'Assistance desk']],
      ['Andheri Metro & Rail Hub', 'Andheri', 'A', ['Tactile paving', 'Wide fare gates']],
      ['Ghatkopar Metro Terminal', 'Ghatkopar', 'A', ['Elevator banks', 'Level boarding']],
      ['Bandra Terminus Concourse', 'Bandra East', 'B', ['Step-free drop-off', 'Tactile path']],
    ],
    airports: [
      ['CSMIA Terminal 2 (International)', 'Sahar', 'A', ['PRMS lounge', 'Ambulift ready']],
      ['CSMIA Terminal 1 (Domestic)', 'Santacruz', 'A', ['Step-free gates', 'Escort service']],
    ],
    'educational-institutions': [
      ['Powai Institute Learning Commons', 'Powai', 'A', ['Adjustable desks', 'Hearing loop']],
      ['BKC Civic Design Library', 'BKC', 'A', ['Sweeping ramp', 'Lift access']],
      ['Dadar Humanities Campus', 'Dadar', 'B', ['Ground hall', 'Wide doorway']],
      ['Fort Heritage Reading Room', 'Fort', 'C', ['Verify rear ramp']],
    ],
    'public-parks': [
      ['Juhu Accessible Coastal Garden', 'Juhu', 'A', ['Smooth paths', 'Shaded benches']],
      ['Powai Blossom Park & Loop', 'Powai', 'A', ['Level walkway', 'Rest pavilions']],
      ['Shivaji Park Perimeter Walk', 'Dadar', 'B', ['Wide outer track', 'Morning calm']],
      ['Hanging Gardens Lower Terrace', 'Malabar Hill', 'C', ['Upper slope steep']],
    ],
    'public-facilities': [
      ['BKC Municipal Citizen Centre', 'BKC', 'A', ['Low counters', 'Step-free parking']],
      ['Bandra Public Community Hall', 'Bandra West', 'B', ['Ramp + Lift', 'Wide washroom']],
      ['Fort General Post Annex', 'Fort', 'C', ['Check side entry']],
      ['Powai Neighbourhood Library', 'Powai', 'A', ['Quiet pods', 'Automatic doors']],
    ],
  },

  Coimbatore: {
    hotels: [
      ['Race Course Serenity Hotel', 'Race Course', 'A', ['Step-free lobby', 'Roll-in suites']],
      ['Avinashi Crest Business Suites', 'Avinashi Road', 'A', ['Wide lifts', 'Priority parking']],
      ['RS Puram Courtyard Inn', 'RS Puram', 'B', ['Level entry', 'Accessible WC']],
      ['Peelamedu Horizon Transit Stay', 'Peelamedu', 'A', ['Airport shuttle', 'Quiet wing']],
    ],
    hospitals: [
      ['Kovai Horizon Care Hospital', 'Avinashi Road', 'A', ['Patient escorts', '24h ramp + lift']],
      ['RS Puram Wellness Medical Centre', 'RS Puram', 'A', ['Covered drop-off', 'Wheelchair loan']],
      ['Peelamedu Heart & Ortho Campus', 'Peelamedu', 'B', ['Wide OPD lifts', 'Ground pharmacy']],
      ['Gandhipuram Day Surgery Clinic', 'Gandhipuram', 'C', ['Confirm parking']],
    ],
    restaurants: [
      ['Race Course Blossom Bistro', 'Race Course', 'A', ['Single-level', 'Pedestal tables']],
      ['RS Puram Courtyard Tiffin House', 'RS Puram', 'B', ['Smooth flooring', 'Wide doorway']],
      ['Avinashi Garden Roast Café', 'Avinashi Road', 'A', ['Step-free terrace', 'Accessible WC']],
      ['Saibaba Colony Spice Kitchen', 'Saibaba Colony', 'C', ['Low threshold note']],
    ],
    'shopping-malls': [
      ['Avinashi Central Galleria Mall', 'Avinashi Road', 'A', ['Panoramic lifts', 'Family washroom']],
      ['Brookefields Atrium Plaza', 'RS Puram', 'A', ['Wide walkways', 'Priority bays']],
      ['Peelamedu Retail Commons', 'Peelamedu', 'B', ['Step-free doors', 'Lift access']],
    ],
    'tourist-attractions': [
      ['Race Course Heritage Promenade', 'Race Course', 'A', ['Smooth loop path', 'Armrest benches']],
      ['Gedee Civic Science Museum', 'Avinashi Road', 'B', ['Ramped entry', 'Flat galleries']],
      ['Valankulam Lake Viewing Deck', 'Sungam', 'A', ['Gentle ramp', 'Seated lake view']],
    ],
    'railway-stations': [
      ['Coimbatore Junction Terminus', 'State Bank Rd', 'A', ['Battery carts', 'Platform lifts']],
      ['Coimbatore North Station', 'Tatabad', 'B', ['Ground ramp', 'Low counter']],
      ['Peelamedu Suburban Halt', 'Peelamedu', 'C', ['Verify footbridge']],
    ],
    airports: [
      ['Coimbatore International Terminal', 'Peelamedu', 'A', ['PRMS desk', 'Ambulift ready']],
    ],
    'educational-institutions': [
      ['Peelamedu Tech Learning Commons', 'Peelamedu', 'A', ['Sweeping ramp', 'Quiet study pods']],
      ['Avinashi Science Library Hub', 'Avinashi Road', 'B', ['Lift to stacks', 'Wide aisles']],
      ['RS Puram Arts & Design College', 'RS Puram', 'B', ['Ground seminar hall', 'Step-free gate']],
      ['Gandhipuram Commerce Academy', 'Gandhipuram', 'D', ['Check upper floors']],
    ],
    'public-parks': [
      ['Race Course Inclusive Walk Loop', 'Race Course', 'A', ['Smooth resin path', 'Rest benches']],
      ['VOC Blossom Gardens', 'Park Gate', 'B', ['Wide main path', 'Shaded pergola']],
      ['RS Puram Neighbourhood Green', 'RS Puram', 'B', ['Level entry', 'Calm mornings']],
    ],
    'public-facilities': [
      ['Coimbatore Central Public Library', 'RS Puram', 'A', ['Ramp + Lift', 'Low reading desks']],
      ['Gandhipuram Citizen Service Hub', 'Gandhipuram', 'B', ['Help desk', 'Accessible WC']],
      ['Peelamedu Community Wellness Hall', 'Peelamedu', 'B', ['Single-level', 'Drop-off bay']],
    ],
  },

  Delhi: {
    hotels: [
      ['Connaught Serenity Grand', 'Connaught Place', 'A', ['Roll-in suites', 'Lowered desk']],
      ['Aerocity Horizon Suites', 'Aerocity', 'A', ['Voice lifts', 'Wide doors']],
      ['Chanakyapuri Diplomatic Stay', 'Chanakyapuri', 'A', ['Step-free lobby', 'Valet drop-off']],
      ['Saket Courtyard Business Hotel', 'Saket', 'B', ['Grab-rail bath', 'Ramp entry']],
      ['Karol Bagh Blossom Residency', 'Karol Bagh', 'C', ['Check parking bays']],
    ],
    hospitals: [
      ['South Delhi Care Campus', 'Saket', 'A', ['24h assistance', 'Dual bank lifts']],
      ['Pusa Road Regional Hospital', 'Rajendra Place', 'A', ['Wheelchair loan', 'Wide OPD aisles']],
      ['Dwarka Horizon Medical Centre', 'Dwarka', 'A', ['Priority bays', 'Tactile signage']],
      ['Vasant Kunj Wellness Institute', 'Vasant Kunj', 'B', ['Ramp + Lift', 'Ground pharmacy']],
      ['Lajpat Nagar Day Care Clinic', 'Lajpat Nagar', 'C', ['Side entry check']],
    ],
    restaurants: [
      ['Khan Market Olive Courtyard', 'Khan Market', 'A', ['Single-level', 'Wide aisles']],
      ['Connaught Veranda Bistro', 'Connaught Place', 'A', ['Pedestal tables', 'Accessible WC']],
      ['Hauz Khas Blossom Café', 'Hauz Khas', 'B', ['Garden terrace', 'Smooth paving']],
      ['Saket Terrace Dining Room', 'Saket', 'A', ['Lift access', 'Calm lighting']],
      ['Aerocity Roast & Kitchen', 'Aerocity', 'A', ['Automatic doors', 'Flush floor']],
    ],
    'shopping-malls': [
      ['Saket Grand Atrium Galleria', 'Saket', 'A', ['Panoramic lifts', 'Mobility loan']],
      ['Vasant Kunj Aurora Promenade', 'Vasant Kunj', 'A', ['Family washrooms', 'Wide walkways']],
      ['Dwarka Central Skylight Mall', 'Dwarka', 'A', ['Level parking', 'Multiple lifts']],
      ['Janakpuri Meridian Plaza', 'Janakpuri', 'B', ['Step-free entry', 'Lift bank']],
      ['Rohini Walk Retail Commons', 'Rohini', 'B', ['Rest benches', 'Flat paths']],
    ],
    'tourist-attractions': [
      ['India Gate Accessible Lawn Walk', 'Central Vista', 'A', ['Tactile paving', 'Smooth paths']],
      ['Lodhi Garden Heritage Loop', 'Lodhi Road', 'B', ['Paved main loop', 'Shaded benches']],
      ['National Crafts Pavilion', 'Pragati Maidan', 'A', ['Ramped entry', 'Audio guides']],
      ['Humayun Interpretive Plaza', 'Nizamuddin', 'C', ['Lower paths flat']],
      ['Qutub Outer Viewing Trail', 'Mehrauli', 'B', ['Assistance desk', 'Smooth approach']],
    ],
    'railway-stations': [
      ['New Delhi Rail Junction', 'Paharganj', 'A', ['Battery carts', 'Platform lifts']],
      ['Hazrat Nizamuddin Rail Hub', 'Nizamuddin', 'B', ['Front ramps', 'Assistance desk']],
      ['Rajiv Chowk Metro Interchange', 'Connaught Place', 'A', ['Tactile tiles', 'Wide fare gates']],
      ['Kashmere Gate Metro Hub', 'Civil Lines', 'A', ['Elevator banks', 'Level boarding']],
      ['Dwarka Sector 21 Interchange', 'Dwarka', 'A', ['Airport link lift', 'Tactile path']],
    ],
    airports: [
      ['Indira Gandhi Terminal 3', 'IGI Airport', 'A', ['Sensory lounge', 'Ambulift ready']],
      ['Indira Gandhi Terminal 2', 'IGI Airport', 'A', ['Step-free paths', 'Escort service']],
    ],
    'educational-institutions': [
      ['South Campus Learning Commons', 'Chanakyapuri', 'A', ['Adjustable desks', 'Hearing loop']],
      ['Dwarka Public Science Library', 'Dwarka', 'A', ['Sweeping ramp', 'Lift access']],
      ['Saket Arts & Media Academy', 'Saket', 'B', ['Ground studios', 'Wide doorway']],
      ['Connaught Civic Reading Hub', 'Connaught Place', 'B', ['Quiet pods', 'Accessible WC']],
    ],
    'public-parks': [
      ['Sunder Nursery Blossom Loop', 'Nizamuddin', 'A', ['Smooth pathways', 'Accessible WC']],
      ['Lodhi Inclusive Morning Grove', 'Lodhi Road', 'B', ['Flat main track', 'Armrest benches']],
      ['Nehru Park Serenity Promenade', 'Chanakyapuri', 'A', ['Gentle ramps', 'Shaded seating']],
      ['Deer Park Outer Walkway', 'Hauz Khas', 'C', ['Confirm gate ramp']],
    ],
    'public-facilities': [
      ['Delhi Public Reading Centre', 'Connaught Place', 'A', ['Braille section', 'Wide ramp']],
      ['Dwarka Citizen Services Annex', 'Dwarka', 'A', ['Low counters', 'Step-free parking']],
      ['Saket Community Arts Auditorium', 'Saket', 'A', ['Hearing loop', 'Level stage']],
      ['Gol Dak Khana Civic Annex', 'Ashoka Road', 'C', ['Side entry ramp']],
    ],
  },

  Pune: {
    hotels: [
      ['Koregaon Park Serenity Suites', 'Koregaon Park', 'A', ['Roll-in suites', 'Garden lobby']],
      ['Viman Nagar Horizon Stay', 'Viman Nagar', 'A', ['Airport shuttle', 'Voice lifts']],
      ['Hinjewadi Crest Business Hotel', 'Hinjewadi', 'A', ['Wide corridors', 'Priority parking']],
      ['Deccan Courtyard Residency', 'Deccan Gymkhana', 'B', ['Ramp entry', 'Lift access']],
    ],
    hospitals: [
      ['Ruby Crest Multispecialty', 'Sangamvadi', 'A', ['24h assistance', 'Dual bank lifts']],
      ['Kothrud Horizon Care Centre', 'Kothrud', 'A', ['Covered drop-off', 'Wheelchair loan']],
      ['Baner Wellness Medical Campus', 'Baner', 'A', ['Wide OPD aisles', 'Tactile signage']],
      ['Viman Nagar Family Clinic', 'Viman Nagar', 'C', ['Confirm washroom']],
    ],
    restaurants: [
      ['Koregaon Olive Garden Bistro', 'Koregaon Park', 'A', ['Step-free terrace', 'Pedestal tables']],
      ['Baner Terracotta Roast Café', 'Baner', 'A', ['Flush flooring', 'Wide aisles']],
      ['Deccan Heritage Tiffin Table', 'Deccan Gymkhana', 'B', ['Ground seating', 'Helpful staff']],
      ['Kothrud Blossom Courtyard', 'Kothrud', 'B', ['Level entry', 'Accessible WC']],
      ['Viman Nagar Sky Lounge Café', 'Viman Nagar', 'A', ['Lift access', 'Calm acoustics']],
    ],
    'shopping-malls': [
      ['Viman Nagar Grand Atrium', 'Viman Nagar', 'A', ['Panoramic lifts', 'Mobility loan']],
      ['Hadapsar Skylight Galleria', 'Hadapsar', 'A', ['Family washrooms', 'Wide walkways']],
      ['Aundh Meridian Commons', 'Aundh', 'B', ['Step-free doors', 'Priority bays']],
      ['Baner Promenade Arcade', 'Baner', 'B', ['Rest benches', 'Lift access']],
    ],
    'tourist-attractions': [
      ['Osho Teerth Quiet Trail Entry', 'Koregaon Park', 'B', ['Smooth main path', 'Shaded benches']],
      ['Empress Garden Sensory Loop', 'Camp', 'A', ['Wide paved loop', 'Rest pavilions']],
      ['Aga Khan Outer Lawn Walkway', 'Kalyani Nagar', 'B', ['Level approaches', 'Seated views']],
      ['Deccan Heritage Craft Gallery', 'Deccan', 'C', ['Verify ramp slope']],
    ],
    'railway-stations': [
      ['Pune Junction Rail Terminus', 'Station Road', 'A', ['Battery buggy', 'Platform lifts']],
      ['Shivajinagar Metro & Rail Hub', 'Shivajinagar', 'A', ['Tactile tiles', 'Wide fare gates']],
      ['Vanaz Metro Interchange', 'Kothrud', 'A', ['Elevator banks', 'Level boarding']],
    ],
    airports: [
      ['Pune New Integrated Terminal', 'Lohegaon', 'A', ['PRMS desk', 'Ambulift ready']],
    ],
    'educational-institutions': [
      ['Shivajinagar Learning Commons', 'Shivajinagar', 'A', ['Sweeping ramp', 'Quiet pods']],
      ['Hinjewadi Digital Library Hub', 'Hinjewadi', 'A', ['Adjustable desks', 'Lift access']],
      ['Kothrud Engineering Annex', 'Kothrud', 'B', ['Ground seminar hall', 'Wide doors']],
      ['Deccan Fine Arts Studio', 'Deccan', 'C', ['Check upper studio']],
    ],
    'public-parks': [
      ['Kamala Nehru Inclusive Garden', 'Deccan', 'B', ['Smooth main walk', 'Shaded benches']],
      ['Baner Biodiversity Path', 'Baner', 'A', ['Wide gentle loop', 'Accessible WC']],
      ['Kalyani Riverside Promenade', 'Kalyani Nagar', 'A', ['Level walkway', 'Evening light']],
    ],
    'public-facilities': [
      ['Pune Civic Central Library', 'Camp', 'A', ['Ramp + Lift', 'Low reading desks']],
      ['Aundh Municipal Citizen Hub', 'Aundh', 'B', ['Low counters', 'Drop-off bay']],
      ['Kothrud Community Wellness Hall', 'Kothrud', 'B', ['Single-level', 'Wide washroom']],
    ],
  },

  Kochi: {
    hotels: [
      ['Marine Drive Backwater Stay', 'Marine Drive', 'A', ['Step-free lobby', 'Roll-in suites']],
      ['Edappally Horizon Suites', 'Edappally', 'A', ['Voice lifts', 'Priority parking']],
      ['Fort Kochi Courtyard Inn', 'Fort Kochi', 'C', ['Heritage ramp note']],
    ],
    hospitals: [
      ['Edappally Pearl Care Hospital', 'Edappally', 'A', ['24h assistance', 'Dual lifts']],
      ['Ernakulam Crescent Medical Hub', 'Ernakulam', 'B', ['Ramp + Lift', 'Wheelchair loan']],
      ['Kakkanad Wellness Clinic', 'Kakkanad', 'A', ['Step-free drop-off', 'Wide doors']],
    ],
    restaurants: [
      ['Fort Kochi Spice Veranda', 'Fort Kochi', 'B', ['Ground seating', 'Portable ramp']],
      ['Marine Drive Coastal Bistro', 'Marine Drive', 'A', ['Single-level', 'Pedestal tables']],
      ['Panampilly Blossom Café', 'Panampilly Nagar', 'A', ['Flush doorway', 'Accessible WC']],
    ],
    'shopping-malls': [
      ['Edappally Grand Atrium Mall', 'Edappally', 'A', ['Panoramic lifts', 'Mobility loan']],
      ['Vyttila Skylight Commons', 'Vyttila', 'B', ['Wide walkways', 'Lift access']],
    ],
    'tourist-attractions': [
      ['Marine Drive Accessible Walkway', 'Marine Drive', 'A', ['Smooth promenade', 'Seated views']],
      ['Fort Kochi Promenade Park', 'Fort Kochi', 'B', ['Flat stone walk', 'Morning breeze']],
    ],
    'railway-stations': [
      ['Ernakulam Junction Terminus', 'Ernakulam South', 'A', ['Battery carts', 'Platform lifts']],
      ['Vyttila Mobility Hub', 'Vyttila', 'A', ['Tactile tiles', 'Wide fare gates']],
    ],
    airports: [
      ['Cochin International Terminal', 'Nedumbassery', 'A', ['PRMS lounge', 'Ambulift ready']],
    ],
    'educational-institutions': [
      ['Kakkanad Tech Learning Commons', 'Kakkanad', 'A', ['Sweeping ramp', 'Quiet pods']],
      ['Ernakulam Public Library Hub', 'Ernakulam', 'B', ['Lift to stacks', 'Wide aisles']],
    ],
    'public-parks': [
      ['Subhash Bose Waterfront Park', 'Ernakulam', 'A', ['Wide gentle loop', 'Accessible WC']],
      ['Panampilly Blossom Grove', 'Panampilly Nagar', 'B', ['Smooth paving', 'Shaded benches']],
    ],
    'public-facilities': [
      ['Ernakulam Citizen Services Hub', 'Ernakulam', 'A', ['Low counters', 'Step-free bay']],
      ['Kakkanad Community Hall', 'Kakkanad', 'B', ['Single-level', 'Wide washroom']],
    ],
  },

  Kolkata: {
    hotels: [
      ['Park Street Serenity Grand', 'Park Street', 'A', ['Roll-in suites', 'Lowered desk']],
      ['New Town Horizon Suites', 'New Town', 'A', ['Voice lifts', 'Wide doors']],
      ['Salt Lake Courtyard Stay', 'Salt Lake', 'B', ['Ramp entry', 'Accessible WC']],
    ],
    hospitals: [
      ['EM Bypass Care Campus', 'Salt Lake', 'A', ['24h assistance', 'Dual bank lifts']],
      ['Alipore Regional Medical Hub', 'Alipore', 'A', ['Covered drop-off', 'Wheelchair loan']],
      ['Ballygunge Day Clinic', 'Ballygunge', 'C', ['Check parking bays']],
    ],
    restaurants: [
      ['Park Street Veranda Bistro', 'Park Street', 'A', ['Single-level', 'Wide aisles']],
      ['Salt Lake Blossom Kitchen', 'Salt Lake', 'A', ['Flush doorway', 'Accessible WC']],
      ['Ballygunge Courtyard Café', 'Ballygunge', 'B', ['Garden terrace', 'Staff help']],
    ],
    'shopping-malls': [
      ['New Town Aurora Galleria', 'New Town', 'A', ['Panoramic lifts', 'Family washroom']],
      ['South City Skylight Mall', 'Prince Anwar Shah', 'A', ['Wide walkways', 'Priority bays']],
    ],
    'tourist-attractions': [
      ['Prinsep Ghat Waterfront Walk', 'Strand Road', 'B', ['Smooth pathway', 'Seated views']],
      ['Eco Park Inclusive Promenade', 'New Town', 'A', ['Buggy service', 'Accessible WC']],
    ],
    'railway-stations': [
      ['Howrah Rail Junction Annex', 'Howrah', 'B', ['Platform ramps', 'Battery buggy']],
      ['Park Street Metro Interchange', 'Park Street', 'A', ['Tactile tiles', 'Lift access']],
    ],
    airports: [
      ['Netaji Subhas Terminal', 'Dum Dum', 'A', ['PRMS desk', 'Ambulift ready']],
    ],
    'educational-institutions': [
      ['New Town Learning Commons', 'New Town', 'A', ['Adjustable desks', 'Quiet pods']],
      ['Alipore National Reading Annex', 'Alipore', 'B', ['Ground ramp', 'Wide doors']],
    ],
    'public-parks': [
      ['Eco Park Blossom Loop', 'New Town', 'A', ['Smooth resin path', 'Rest pavilions']],
      ['Rabindra Sarobar Morning Track', 'Southern Ave', 'B', ['Wide main path', 'Shaded benches']],
    ],
    'public-facilities': [
      ['Salt Lake Citizen Service Hub', 'Salt Lake', 'A', ['Low counters', 'Step-free bay']],
      ['Ballygunge Community Arts Hall', 'Ballygunge', 'B', ['Level stage', 'Wide washroom']],
    ],
  },

  Jaipur: {
    hotels: [
      ['Malviya Nagar Serenity Stay', 'Malviya Nagar', 'A', ['Roll-in suites', 'Step-free lobby']],
      ['C-Scheme Courtyard Hotel', 'C-Scheme', 'A', ['Valet drop-off', 'Voice lifts']],
      ['Vaishali Heritage Boutique Inn', 'Vaishali Nagar', 'B', ['Ramp entry', 'Quiet rooms']],
    ],
    hospitals: [
      ['Malviya Care Multispecialty', 'Malviya Nagar', 'A', ['24h assistance', 'Dual lifts']],
      ['C-Scheme Horizon Medical Hub', 'C-Scheme', 'A', ['Covered drop-off', 'Wheelchair loan']],
      ['Mansarovar Wellness Clinic', 'Mansarovar', 'B', ['Ramp + Lift', 'Ground pharmacy']],
    ],
    restaurants: [
      ['C-Scheme Blossom Courtyard', 'C-Scheme', 'A', ['Single-level', 'Pedestal tables']],
      ['Malviya Olive & Spice Bistro', 'Malviya Nagar', 'A', ['Wide aisles', 'Accessible WC']],
      ['Vaishali Terrace Roast Café', 'Vaishali Nagar', 'B', ['Smooth paving', 'Staff help']],
    ],
    'shopping-malls': [
      ['Malviya World Atrium Mall', 'Malviya Nagar', 'A', ['Panoramic lifts', 'Mobility loan']],
      ['Vaishali Skylight Commons', 'Vaishali Nagar', 'B', ['Wide walkways', 'Priority bays']],
    ],
    'tourist-attractions': [
      ['Jawahar Circle Inclusive Walk', 'Malviya Nagar', 'A', ['Smooth loop path', 'Shaded benches']],
      ['Albert Hall Outer Promenade', 'Ram Niwas', 'B', ['Flat approach', 'Ramp check']],
    ],
    'railway-stations': [
      ['Jaipur Junction Terminus', 'Station Road', 'A', ['Battery carts', 'Platform lifts']],
      ['Sindhi Camp Metro Hub', 'Sindhi Camp', 'A', ['Tactile paving', 'Wide fare gates']],
    ],
    airports: [
      ['Jaipur International Terminal', 'Sanganer', 'A', ['PRMS desk', 'Ambulift ready']],
    ],
    'educational-institutions': [
      ['Malviya Tech Learning Commons', 'Malviya Nagar', 'A', ['Sweeping ramp', 'Quiet pods']],
      ['C-Scheme Public Design Library', 'C-Scheme', 'B', ['Lift to stacks', 'Wide aisles']],
    ],
    'public-parks': [
      ['Central Park Accessible Loop', 'C-Scheme', 'A', ['Smooth resin track', 'Rest benches']],
      ['Jawahar Blossom Gardens', 'Malviya Nagar', 'A', ['Wide gentle paths', 'Accessible WC']],
    ],
    'public-facilities': [
      ['C-Scheme Citizen Services Hub', 'C-Scheme', 'A', ['Low counters', 'Step-free bay']],
      ['Malviya Community Hall', 'Malviya Nagar', 'B', ['Single-level', 'Wide washroom']],
    ],
  },
};
