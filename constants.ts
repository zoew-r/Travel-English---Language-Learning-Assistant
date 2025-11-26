import { AppData } from './types';

export const APP_DATA: AppData = {
  "title": "Travel English - Language Learning Assistant",
  "version": "1.0",
  "topics": [
    {
      "id": "shopping",
      "name": "Shopping",
      "icon": "🛍️",
      "scenarios": [
        {
          "id": "product_features",
          "name": "Explaining the Features You Want",
          "conversations": [
            {
              "id": "camera_shopping",
              "title": "Looking for a Digital Camera",
              "brief": "Learn how to explain specific product features you need when shopping for electronics.",
              "dialogue": [
                { "speaker": "Sales Associate", "text": "Hello! How can I help you today?" },
                { "speaker": "You", "text": "Hi, I'm looking for a digital camera." },
                { "speaker": "Sales Associate", "text": "Great! What will you be using it for mainly?" },
                { "speaker": "You", "text": "I'm traveling through Europe, so I need something portable but with good quality for landscape photos." },
                { "speaker": "Sales Associate", "text": "I see. Do you have any specific features in mind?" },
                { "speaker": "You", "text": "Yes, I'd like something with good zoom capability, maybe 20x or more. And it should be easy to use—I'm not a professional photographer." },
                { "speaker": "Sales Associate", "text": "Understood. What about video? Do you need 4K recording?" },
                { "speaker": "You", "text": "That would be nice, but it's not essential. Battery life is more important since I'll be out all day." },
                { "speaker": "Sales Associate", "text": "Perfect. I have two models that fit your needs really well. This one here has 30x optical zoom, excellent battery life—about 400 shots per charge—and it's very compact. It's $450." },
                { "speaker": "You", "text": "That sounds promising. Does it have image stabilization? My hands aren't always steady." },
                { "speaker": "Sales Associate", "text": "Yes, it has optical image stabilization, which is great for handheld shots. Would you like to try it out?" },
                { "speaker": "You", "text": "Yes, please! That would be helpful." }
              ]
            }
          ]
        },
        {
          "id": "clothes_fitting",
          "name": "Shop for Clothes & Fitting Room",
          "conversations": [
            {
              "id": "jeans_shopping",
              "title": "Buying Jeans and Using Fitting Room",
              "brief": "Navigate clothing stores with confidence. Learn how to ask for sizes and locate fitting rooms.",
              "dialogue": [
                { "speaker": "You", "text": "Excuse me, I'm looking for women's jeans." },
                { "speaker": "Store Clerk", "text": "They're on the second floor, in the back left corner. Take the escalator up." },
                { "speaker": "You", "text": "Thank you!" },
                { "speaker": "Sales Associate", "text": "Finding everything okay?" },
                { "speaker": "You", "text": "I'm looking for dark wash skinny jeans, size 8. Do you have these in that size?" },
                { "speaker": "Sales Associate", "text": "Let me check for you. Here we go—size 8 in dark indigo. We also have black if you'd like to try both." },
                { "speaker": "You", "text": "Yes, I'll try both. Where are the fitting rooms?" },
                { "speaker": "Sales Associate", "text": "Right this way, they're just around the corner. How many items do you have?" },
                { "speaker": "You", "text": "Just these two pairs." },
                { "speaker": "Sales Associate", "text": "Perfect. Here's your number tag. Let me know if you need different sizes—I'm happy to grab them for you." },
                { "speaker": "You", "text": "Thank you!" },
                { "speaker": "You", "text": "Excuse me, do you have these dark ones in a size 10? They're a bit too tight." },
                { "speaker": "Sales Associate", "text": "Sure! Let me get those for you. One moment." },
                { "speaker": "Sales Associate", "text": "Here you are. Also, those are currently 25% off, just so you know." },
                { "speaker": "You", "text": "Oh, that's great! I'll try these on." },
                { "speaker": "You", "text": "These fit perfectly! I'll take them." },
                { "speaker": "Sales Associate", "text": "Wonderful! I'll take those up to the register for you. Anything else I can help you find?" },
                { "speaker": "You", "text": "No, that's all. Thank you for your help!" }
              ]
            }
          ]
        },
        {
          "id": "negotiating_price",
          "name": "Negotiating Price",
          "conversations": [
            {
              "id": "market_bargaining",
              "title": "Bargaining at a Market Stall",
              "brief": "Master the art of polite negotiation at markets and shops.",
              "dialogue": [
                { "speaker": "You", "text": "Hello, I'm interested in this leather bag. How much is it?" },
                { "speaker": "Vendor", "text": "That one is $180. It's genuine leather, handmade." },
                { "speaker": "You", "text": "It's beautiful, but that's a bit more than I planned to spend. Is there any flexibility on the price?" },
                { "speaker": "Vendor", "text": "Well, it's high quality leather. But since you seem interested... I could do $160." },
                { "speaker": "You", "text": "I appreciate that. I'm actually buying gifts for a few people. If I buy two items, could you do better on the price?" },
                { "speaker": "Vendor", "text": "What else are you interested in?" },
                { "speaker": "You", "text": "This wallet here—how much is that?" },
                { "speaker": "Vendor", "text": "That's $45. So together, normally $225." },
                { "speaker": "You", "text": "Would you take $180 for both?" },
                { "speaker": "Vendor", "text": "Hmm... that's pretty low. I could do $190 for both—that's already over 15% off." },
                { "speaker": "You", "text": "How about $185, and I'll pay cash right now?" },
                { "speaker": "Vendor", "text": "Okay, you have a deal. $185 cash for both." },
                { "speaker": "You", "text": "Perfect! Thank you so much." },
                { "speaker": "Vendor", "text": "You're welcome. Let me wrap these nicely for you." }
              ]
            }
          ]
        },
        {
          "id": "checkout",
          "name": "Check Out",
          "conversations": [
            {
              "id": "checkout_rewards",
              "title": "Paying and Signing Up for Rewards",
              "brief": "Complete your purchase smoothly at the register.",
              "dialogue": [
                { "speaker": "You", "text": "Hi, I'd like to purchase these, please." },
                { "speaker": "Cashier", "text": "Sure! Did you find everything you needed today?" },
                { "speaker": "You", "text": "Yes, thank you. Do you have these earrings in a box or gift packaging?" },
                { "speaker": "Cashier", "text": "Yes, we have complimentary gift boxes. Would you like one?" },
                { "speaker": "You", "text": "Yes, please." },
                { "speaker": "Cashier", "text": "No problem. Let me ring these up... Your total is $67.50. Do you have a rewards card with us?" },
                { "speaker": "You", "text": "No, I don't. Is it free to sign up?" },
                { "speaker": "Cashier", "text": "Yes, completely free! You'd save 10% on today's purchase, and you get points for future discounts. It just takes a minute." },
                { "speaker": "You", "text": "Sure, I'll sign up." },
                { "speaker": "Cashier", "text": "Great! I just need your email and phone number." },
                { "speaker": "You", "text": "My email is sarah.travel@email.com, and my phone is 555-0123." },
                { "speaker": "Cashier", "text": "Perfect, you're all set! With your new member discount, your new total is $60.75. How would you like to pay?" },
                { "speaker": "You", "text": "Credit card, please. Also, can I get a receipt?" },
                { "speaker": "Cashier", "text": "Of course. You can choose email or printed receipt." },
                { "speaker": "You", "text": "Printed, please." },
                { "speaker": "Cashier", "text": "Here's your receipt and your gift box. You saved $6.75 today!" },
                { "speaker": "You", "text": "Excellent, thank you!" },
                { "speaker": "Cashier", "text": "You're welcome! Have a great day!" }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "restaurant",
      "name": "Restaurant",
      "icon": "🍽️",
      "scenarios": [
        {
          "id": "making_reservation",
          "name": "Making Reservation",
          "conversations": [
            {
              "id": "booking_table",
              "title": "Booking a Table for Four",
              "brief": "Make restaurant reservations like a pro. Practice specifying date, time, and party size.",
              "dialogue": [
                { "speaker": "You", "text": "Hello, I'd like to make a reservation for dinner." },
                { "speaker": "Host", "text": "Of course! What day would you like to come in?" },
                { "speaker": "You", "text": "This Saturday, around 7 PM if possible." },
                { "speaker": "Host", "text": "Let me check... Yes, we have availability at 7 PM. How many people?" },
                { "speaker": "You", "text": "Four people, please." },
                { "speaker": "Host", "text": "Perfect. May I have your name?" },
                { "speaker": "You", "text": "It's Sarah Chen." },
                { "speaker": "Host", "text": "Great, Ms. Chen. So that's a table for four this Saturday at 7 PM. Can I get a phone number in case we need to reach you?" },
                { "speaker": "You", "text": "Yes, it's 555-0123." },
                { "speaker": "Host", "text": "Wonderful. We have you all set. We'll hold the table for 15 minutes past your reservation time." },
                { "speaker": "You", "text": "Thank you so much!" },
                { "speaker": "Host", "text": "You're welcome. We look forward to seeing you Saturday!" }
              ]
            }
          ]
        },
        {
          "id": "ordering_food",
          "name": "Ordering Food",
          "conversations": [
            {
              "id": "placing_order",
              "title": "Asking About Menu and Placing Order",
              "brief": "Order meals confidently. Learn to ask about menu items and dietary restrictions.",
              "dialogue": [
                { "speaker": "Waiter", "text": "Good evening! Can I start you off with something to drink?" },
                { "speaker": "You", "text": "Yes, I'll have a glass of red wine, please. What do you recommend?" },
                { "speaker": "Waiter", "text": "Our house Merlot is very popular, or if you prefer something bolder, the Cabernet Sauvignon is excellent." },
                { "speaker": "You", "text": "I'll try the Merlot, thank you." },
                { "speaker": "Waiter", "text": "Great choice. Are you ready to order, or do you need a few more minutes?" },
                { "speaker": "You", "text": "I have a question about the grilled salmon. Does it come with vegetables?" },
                { "speaker": "Waiter", "text": "Yes, it comes with roasted seasonal vegetables and your choice of rice or mashed potatoes." },
                { "speaker": "You", "text": "Perfect. I'll have that with rice, please. Also, is the soup vegetarian?" },
                { "speaker": "Waiter", "text": "The tomato basil soup is vegetarian, but the French onion contains beef broth." },
                { "speaker": "You", "text": "I'll have the tomato basil soup as a starter then." },
                { "speaker": "Waiter", "text": "Excellent. Just to confirm: one tomato basil soup and the grilled salmon with rice. Any allergies I should inform the kitchen about?" },
                { "speaker": "You", "text": "No allergies, thank you." },
                { "speaker": "Waiter", "text": "Perfect. I'll get that right in for you." }
              ]
            }
          ]
        },
        {
          "id": "pay_bill",
          "name": "Pay the Bill",
          "conversations": [
            {
              "id": "split_payment",
              "title": "Requesting Check and Splitting Payment",
              "brief": "Handle restaurant bills professionally. Practice requesting the check and splitting payments.",
              "dialogue": [
                { "speaker": "You", "text": "Excuse me, could we have the check, please?" },
                { "speaker": "Waiter", "text": "Certainly! Did you enjoy everything?" },
                { "speaker": "You", "text": "Yes, it was delicious. Compliments to the chef!" },
                { "speaker": "Waiter", "text": "I'm so glad to hear that. I'll be right back with your check." },
                { "speaker": "Waiter", "text": "Here you are. Take your time." },
                { "speaker": "You", "text": "Actually, I have a question. What's this service charge here?" },
                { "speaker": "Waiter", "text": "That's an 18% gratuity that's automatically added for parties of six or more. I see you were four people though—let me get that corrected for you." },
                { "speaker": "You", "text": "Oh, thank you. Also, can we split this between two cards?" },
                { "speaker": "Waiter", "text": "Absolutely. Would you like to split it evenly, or specific amounts on each card?" },
                { "speaker": "You", "text": "Evenly, please." },
                { "speaker": "Waiter", "text": "No problem. I'll be right back with the corrected bill and two payment slips." },
                { "speaker": "You", "text": "Here are both cards." },
                { "speaker": "Waiter", "text": "Perfect, I'll process these and be right back." },
                { "speaker": "Waiter", "text": "Here you go. Thank you so much for joining us tonight!" },
                { "speaker": "You", "text": "Thank you, we had a great experience!" }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "hotel",
      "name": "Hotel",
      "icon": "🏨",
      "scenarios": [
        {
          "id": "checking_in",
          "name": "Checking In",
          "conversations": [
            {
              "id": "hotel_arrival",
              "title": "Arrival and Room Assignment",
              "brief": "Check into hotels smoothly. Learn to confirm reservations and understand incidental charges.",
              "dialogue": [
                { "speaker": "You", "text": "Hello, I have a reservation under Sarah Chen." },
                { "speaker": "Receptionist", "text": "Good evening, Ms. Chen! Welcome to the Grand Plaza Hotel. Let me pull up your reservation. Yes, I have you here for three nights, checking out on the 15th. Is that correct?" },
                { "speaker": "You", "text": "Yes, that's right." },
                { "speaker": "Receptionist", "text": "Perfect. I have you booked for a queen room with a city view. May I see your ID and a credit card for incidentals, please?" },
                { "speaker": "You", "text": "Sure, here you go. What are incidentals exactly?" },
                { "speaker": "Receptionist", "text": "We place a hold of $50 per night for any room service, minibar items, or other charges. If you don't use anything, the hold is released at checkout." },
                { "speaker": "You", "text": "I see. Also, I requested a room on a higher floor if possible. Is that available?" },
                { "speaker": "Receptionist", "text": "Let me check... Yes, I can put you on the 12th floor. Would that work?" },
                { "speaker": "You", "text": "That's great, thank you!" },
                { "speaker": "Receptionist", "text": "Wonderful. You're in room 1205. Here are your key cards—you have two. Breakfast is served from 6:30 to 10:30 AM in the restaurant on the ground floor. WiFi password is on this card. Do you need help with your luggage?" },
                { "speaker": "You", "text": "No, I can manage. What time is checkout?" },
                { "speaker": "Receptionist", "text": "Checkout is at 11 AM, but you can request late checkout at the desk—subject to availability." },
                { "speaker": "You", "text": "Perfect. One more question—is there a safe in the room?" },
                { "speaker": "Receptionist", "text": "Yes, there's an electronic safe in the closet. Instructions are inside. Is there anything else I can help you with?" },
                { "speaker": "You", "text": "No, that's all. Thank you!" },
                { "speaker": "Receptionist", "text": "You're very welcome. The elevators are to your right. Enjoy your stay!" }
              ]
            }
          ]
        },
        {
          "id": "hotel_facilities",
          "name": "Hotel Facilities",
          "conversations": [
            {
              "id": "facilities_inquiry",
              "title": "Inquiring About Gym, Pool, and Services",
              "brief": "Get the most out of your hotel stay. Ask about fitness centers, pools, and services.",
              "dialogue": [
                { "speaker": "You", "text": "Excuse me, I have some questions about the hotel facilities." },
                { "speaker": "Concierge", "text": "Of course! I'm happy to help. What would you like to know?" },
                { "speaker": "You", "text": "First, do you have a fitness center? And what are the hours?" },
                { "speaker": "Concierge", "text": "Yes, we have a 24-hour fitness center on the 3rd floor. You'll need your room key to access it." },
                { "speaker": "You", "text": "Great! What about a swimming pool?" },
                { "speaker": "Concierge", "text": "We have an indoor heated pool on the 3rd floor as well, open from 6 AM to 10 PM. There's also a hot tub right next to it." },
                { "speaker": "You", "text": "Excellent. Are towels provided there?" },
                { "speaker": "Concierge", "text": "Yes, pool towels are available in the fitness center area. Just please don't take them to your room—we have separate bath towels there." },
                { "speaker": "You", "text": "Understood. Do you have a business center? I need to print some documents." },
                { "speaker": "Concierge", "text": "Yes, our business center is on the lobby level, near the restaurant. It has computers, printers, and a scanner. It's complimentary for guests." },
                { "speaker": "You", "text": "Perfect. One last thing—is there laundry service?" },
                { "speaker": "Concierge", "text": "We offer both same-day and overnight laundry service. There's a laundry bag and price list in your closet. Just fill out the form, put items in the bag, and call housekeeping for pickup." },
                { "speaker": "You", "text": "And is there a self-service option?" },
                { "speaker": "Concierge", "text": "Yes, we have coin-operated washers and dryers on the 5th floor. We sell detergent packets at the front desk for $2." },
                { "speaker": "You", "text": "That's very helpful, thank you so much!" },
                { "speaker": "Concierge", "text": "My pleasure! Enjoy the facilities, and let us know if you need anything else." }
              ]
            }
          ]
        },
        {
          "id": "problems_complaints",
          "name": "Problems & Complaints",
          "conversations": [
            {
              "id": "room_issues",
              "title": "Reporting AC Issue and Noise Complaint",
              "brief": "Address hotel room problems effectively and politely.",
              "dialogue": [
                { "speaker": "You", "text": "Hi, I'm calling from room 1205. I'm having some issues with my room." },
                { "speaker": "Front Desk", "text": "I'm sorry to hear that. What seems to be the problem?" },
                { "speaker": "You", "text": "Well, first, the air conditioning doesn't seem to be working. It's quite warm in here." },
                { "speaker": "Front Desk", "text": "I apologize for the inconvenience. Let me send maintenance up right away. What else is wrong?" },
                { "speaker": "You", "text": "The bathroom sink is dripping constantly, and there's only one towel in the bathroom. I thought standard was two per guest?" },
                { "speaker": "Front Desk", "text": "You're absolutely right, and I apologize. I'll send housekeeping up immediately with extra towels, and maintenance will check both the AC and the sink." },
                { "speaker": "You", "text": "Thank you. Also, I hate to complain, but the room next door has been very loud—TV volume up high—and it's almost 11 PM." },
                { "speaker": "Front Desk", "text": "I completely understand. We have quiet hours starting at 10 PM. I'll contact that room right away and ask them to keep the noise down." },
                { "speaker": "You", "text": "I appreciate that." },
                { "speaker": "Front Desk", "text": "Is there anything else we can do for you right now?" },
                { "speaker": "You", "text": "No, that covers it. How long until maintenance arrives?" },
                { "speaker": "Front Desk", "text": "They should be there within 15 minutes. Again, I'm very sorry for these issues. We'll make a note on your account." },
                { "speaker": "Front Desk", "text": "Ms. Chen, this is the front desk calling. I wanted to follow up—did maintenance resolve the AC and sink issues?" },
                { "speaker": "You", "text": "Yes, they just left. Everything's working now, thank you." },
                { "speaker": "Front Desk", "text": "Wonderful. And the noise next door?" },
                { "speaker": "You", "text": "Much better, it's quiet now." },
                { "speaker": "Front Desk", "text": "Excellent. As an apology for the inconvenience, we'd like to offer you complimentary breakfast tomorrow morning. Does that work for you?" },
                { "speaker": "You", "text": "That's very kind, thank you. I appreciate you taking care of everything so quickly." },
                { "speaker": "Front Desk", "text": "It's our pleasure. If you need anything else at all, please don't hesitate to call. Have a good night!" }
              ]
            }
          ]
        },
        {
          "id": "checking_out",
          "name": "Checking Out",
          "conversations": [
            {
              "id": "hotel_checkout",
              "title": "Settling Bill and Luggage Storage",
              "brief": "Check out efficiently from your hotel. Practice reviewing bills and arranging luggage storage.",
              "dialogue": [
                { "speaker": "You", "text": "Hello, I'd like to check out. Room 1205." },
                { "speaker": "Receptionist", "text": "Certainly, Ms. Chen. How was your stay with us?" },
                { "speaker": "You", "text": "It was very nice, thank you. After that first night, everything was perfect." },
                { "speaker": "Receptionist", "text": "I'm glad we could make things right. Let me pull up your bill. I show three nights at $159 per night, the incidental hold of $150, and... it looks like you used the minibar for two bottles of water?" },
                { "speaker": "You", "text": "Yes, that's correct." },
                { "speaker": "Receptionist", "text": "So that's $6 for the water. Your complimentary breakfast has been applied. Your total is $483, and we'll release $144 from your incidental hold. Here's an itemized receipt." },
                { "speaker": "You", "text": "Everything looks correct. Can I pay with a different card than the one I checked in with?" },
                { "speaker": "Receptionist", "text": "Absolutely. I'll just need to see that card please." },
                { "speaker": "You", "text": "Here you go." },
                { "speaker": "Receptionist", "text": "Perfect. You're all set. Would you like a printed receipt or should I email it?" },
                { "speaker": "You", "text": "Email is fine." },
                { "speaker": "Receptionist", "text": "Done. Just so you know, you'll receive a survey about your stay. We'd love to hear your feedback." },
                { "speaker": "You", "text": "Sure, I'll fill it out. Oh, one more thing—can I leave my luggage here for a few hours? My flight isn't until this evening." },
                { "speaker": "Receptionist", "text": "Of course! We offer complimentary luggage storage. Just bring your bags to the bell desk right over there, and they'll give you a claim ticket." },
                { "speaker": "You", "text": "Perfect, thank you!" },
                { "speaker": "Receptionist", "text": "You're very welcome. Thank you for staying with us, and we hope to see you again!" }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "transportation",
      "name": "Transportation",
      "icon": "🚇",
      "scenarios": [
        {
          "id": "airport",
          "name": "Airport",
          "conversations": [
            {
              "id": "checkin_counter",
              "title": "Check-in Counter",
              "brief": "Navigate airport check-in with ease. Discuss seat preferences and baggage allowances.",
              "dialogue": [
                { "speaker": "You", "text": "Hello, I'm checking in for flight AA245 to London." },
                { "speaker": "Agent", "text": "Good morning! May I see your passport and confirmation number, please?" },
                { "speaker": "You", "text": "Here's my passport. The confirmation is on my phone—is that okay?" },
                { "speaker": "Agent", "text": "That's perfect, thank you. Ms. Chen, I see you booked economy. Would you be interested in upgrading to premium economy for $150?" },
                { "speaker": "You", "text": "No, thank you. I'm fine with economy. Can I get a window seat?" },
                { "speaker": "Agent", "text": "Let me see what's available... Yes, I can give you 27A. That's a window seat." },
                { "speaker": "You", "text": "Great! How many bags am I allowed to check?" },
                { "speaker": "Agent", "text": "You're allowed one checked bag up to 50 pounds and one carry-on plus a personal item." },
                { "speaker": "You", "text": "Perfect. Just this one suitcase to check." },
                { "speaker": "Agent", "text": "That's 42 pounds, so you're good. Any liquids, batteries, or sharp objects in here?" },
                { "speaker": "You", "text": "No, nothing like that." },
                { "speaker": "Agent", "text": "Excellent. Here's your boarding pass and baggage claim ticket. You're boarding at gate B7, and boarding begins at 2:15 PM. Security is to your left." },
                { "speaker": "You", "text": "What time should I be at the gate?" },
                { "speaker": "Agent", "text": "I'd recommend being there by 2:00 PM. The flight is quite full." },
                { "speaker": "You", "text": "Thank you! One last question—will there be a meal on this flight?" },
                { "speaker": "Agent", "text": "Yes, it's a seven-hour flight, so you'll receive one complimentary meal and beverages." },
                { "speaker": "You", "text": "Perfect, thank you so much!" }
              ]
            },
            {
              "id": "security_checkpoint",
              "title": "Security Checkpoint",
              "brief": "Pass through airport security smoothly. Understand security requirements.",
              "dialogue": [
                { "speaker": "Security Officer", "text": "Please place your bags, laptop, liquids, and any metal items in the bins." },
                { "speaker": "You", "text": "Do I need to take off my shoes?" },
                { "speaker": "Security Officer", "text": "Yes, please. Shoes, belt, and jacket in the bin." },
                { "speaker": "You", "text": "My laptop is in my backpack—do I need to take it out?" },
                { "speaker": "Security Officer", "text": "Yes, laptop in a separate bin, please." },
                { "speaker": "You", "text": "Okay. Is my tablet okay to stay in the bag?" },
                { "speaker": "Security Officer", "text": "Yes, tablets can stay. Please step through the scanner when I signal you." },
                { "speaker": "Security Officer", "text": "Ma'am, we need to check your carry-on. Please step aside." },
                { "speaker": "You", "text": "Is something wrong?" },
                { "speaker": "Security Officer", "text": "Just routine. Do you have any liquids in here?" },
                { "speaker": "You", "text": "Yes, I have a small toiletry bag with travel-size items—all under 3.4 ounces." },
                { "speaker": "Security Officer", "text": "Okay, you're all clear. Have a good flight!" },
                { "speaker": "You", "text": "Thank you!" }
              ]
            }
          ]
        },
        {
          "id": "train_ticket",
          "name": "Buying Train Ticket",
          "conversations": [
            {
              "id": "ticket_purchase",
              "title": "Purchasing High-Speed Train Ticket",
              "brief": "Buy train tickets confidently at stations.",
              "dialogue": [
                { "speaker": "You", "text": "Hello, I'd like to buy a ticket to Florence, please." },
                { "speaker": "Ticket Agent", "text": "Certainly! What date are you traveling?" },
                { "speaker": "You", "text": "Tomorrow, November 28th. What time do trains leave?" },
                { "speaker": "Ticket Agent", "text": "We have departures every hour starting at 6:00 AM. The last train is at 9:00 PM." },
                { "speaker": "You", "text": "What's the travel time?" },
                { "speaker": "Ticket Agent", "text": "The high-speed trains take about 1 hour and 35 minutes. The regional trains take about 3 hours but are cheaper." },
                { "speaker": "You", "text": "I'll take the high-speed train. What time would you recommend?" },
                { "speaker": "Ticket Agent", "text": "The 10:00 AM is popular—not too early, and you arrive before lunch. Or the 2:00 PM if you prefer afternoon travel." },
                { "speaker": "You", "text": "The 10:00 AM sounds good. How much is it?" },
                { "speaker": "Ticket Agent", "text": "One-way or round-trip?" },
                { "speaker": "You", "text": "Just one-way for now." },
                { "speaker": "Ticket Agent", "text": "Second class is €45, and first class is €65. First class includes more space and complimentary snacks." },
                { "speaker": "You", "text": "I'll take second class. Is this a reserved seat?" },
                { "speaker": "Ticket Agent", "text": "Yes, all high-speed trains have assigned seating. Would you like window or aisle?" },
                { "speaker": "You", "text": "Window, please. And which platform does it leave from?" },
                { "speaker": "Ticket Agent", "text": "Platform 16, but that information is also on your ticket. I recommend arriving 15 minutes early." },
                { "speaker": "You", "text": "Can I change this ticket if my plans change?" },
                { "speaker": "Ticket Agent", "text": "This is a base fare ticket—you can change it for a €10 fee up to the day before departure. Or you can pay €15 more now for a flexible ticket with free changes." },
                { "speaker": "You", "text": "I'll stick with the base fare. Can I pay by card?" },
                { "speaker": "Ticket Agent", "text": "Yes, of course. Here's your ticket and receipt. Your seat is Coach 4, Seat 42A." },
                { "speaker": "You", "text": "Do I need to validate this anywhere before boarding?" },
                { "speaker": "Ticket Agent", "text": "No, high-speed train tickets are pre-validated. Just board directly with this ticket." },
                { "speaker": "You", "text": "Perfect, thank you!" },
                { "speaker": "Ticket Agent", "text": "Have a pleasant journey!" }
              ]
            }
          ]
        },
        {
          "id": "asking_directions",
          "name": "Asking for Direction",
          "conversations": [
            {
              "id": "metro_directions",
              "title": "Getting Metro Directions",
              "brief": "Master subway systems in foreign cities. Ask for directions and understand ticket types.",
              "dialogue": [
                { "speaker": "You", "text": "Excuse me, I'm trying to get to the Colosseum. Which line should I take?" },
                { "speaker": "Local", "text": "You need the blue line—Line B. That's one floor down." },
                { "speaker": "You", "text": "Thank you! Do I take it toward Rebibbia or Laurentina?" },
                { "speaker": "Local", "text": "Toward Laurentina. Get off at Colosseo station—it's about five stops from here." },
                { "speaker": "You", "text": "Great! Where can I buy a ticket?" },
                { "speaker": "Local", "text": "See those machines over there? They accept cash and cards. Or there's a ticket office if you prefer." },
                { "speaker": "You", "text": "How much is a ticket?" },
                { "speaker": "Local", "text": "A single ride is €1.50. But if you're doing a lot of traveling today, the day pass is €7." },
                { "speaker": "You", "text": "I'll probably take several trips. How long is the day pass valid?" },
                { "speaker": "Local", "text": "Until midnight tonight. You can use it on metro, buses, and trams—unlimited rides." },
                { "speaker": "You", "text": "That sounds perfect. Do I need to validate the ticket?" },
                { "speaker": "Local", "text": "Yes, very important! Validate it at those yellow machines before you go through the gates. First time only—then it's good for the whole day." },
                { "speaker": "You", "text": "Thank you so much!" },
                { "speaker": "Local", "text": "No problem. Have a good day!" }
              ]
            },
            {
              "id": "bus_directions",
              "title": "Finding the Right Bus",
              "brief": "Navigate city bus systems with confidence. Identify correct routes and purchase tickets.",
              "dialogue": [
                { "speaker": "You", "text": "Excuse me, does this bus go to the Eiffel Tower?" },
                { "speaker": "Stranger", "text": "No, you need the number 82 or 42. This is the 63." },
                { "speaker": "You", "text": "Where can I catch the 82?" },
                { "speaker": "Stranger", "text": "Across the street, at the stop on the other side. See the sign over there?" },
                { "speaker": "You", "text": "Yes, I see it. How often does it run?" },
                { "speaker": "Stranger", "text": "Every 10 to 15 minutes usually." },
                { "speaker": "You", "text": "Do I buy the ticket on the bus or beforehand?" },
                { "speaker": "Stranger", "text": "You can buy on the bus from the driver, but it's a bit more expensive—€2.50 instead of €2." },
                { "speaker": "You", "text": "Where can I buy the cheaper ticket?" },
                { "speaker": "Stranger", "text": "At the metro station, tobacco shops, or newspaper kiosks. There's a tobacco shop just down that street." },
                { "speaker": "You", "text": "Perfect! And how many stops is it to the Eiffel Tower?" },
                { "speaker": "Stranger", "text": "About eight stops. The stop is called \"Tour Eiffel.\" The bus has a digital display showing upcoming stops." },
                { "speaker": "You", "text": "Is there an announcement in English?" },
                { "speaker": "Stranger", "text": "Sometimes, but not always. I'd recommend counting stops or using Google Maps—it shows your location in real-time." },
                { "speaker": "You", "text": "That's helpful, thank you! One more question—do I need to signal when I want to get off?" },
                { "speaker": "Stranger", "text": "Yes, press the red button on the pole when you hear your stop announced or see it on the display." },
                { "speaker": "You", "text": "Got it. Thanks for all your help!" },
                { "speaker": "Stranger", "text": "You're welcome! Enjoy the Eiffel Tower!" }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "emergency",
      "name": "Emergency",
      "icon": "🚨",
      "scenarios": [
        {
          "id": "missing_things",
          "name": "Missing Things",
          "conversations": [
            {
              "id": "missing_passport",
              "title": "Missing Passport at Hotel",
              "brief": "Handle the stress of losing important documents. Practice staying calm and seeking help.",
              "dialogue": [
                { "speaker": "You", "text": "Hello, I need help urgently. I can't find my passport anywhere." },
                { "speaker": "Hotel Receptionist", "text": "I'm sorry to hear that. When did you last see it?" },
                { "speaker": "You", "text": "I had it yesterday when I checked into the hotel. I think I might have left it at a restaurant." },
                { "speaker": "Hotel Receptionist", "text": "Okay, let's stay calm. First, have you checked your room thoroughly? Sometimes it slips between papers or into bags." },
                { "speaker": "You", "text": "Yes, I've looked everywhere in my room." },
                { "speaker": "Hotel Receptionist", "text": "Which restaurant did you visit?" },
                { "speaker": "You", "text": "The Italian place two blocks away—Luigi's." },
                { "speaker": "Hotel Receptionist", "text": "Let me call them for you right now. Hello, this is the Grand Plaza Hotel. We have a guest who may have left a passport at your restaurant yesterday... Yes... Under what name?" },
                { "speaker": "You", "text": "Sarah Chen." },
                { "speaker": "Hotel Receptionist", "text": "Sarah Chen... Oh wonderful, thank you! Good news—they have it! They found it on your table last night." },
                { "speaker": "You", "text": "Oh, thank goodness! Can I go pick it up now?" },
                { "speaker": "Hotel Receptionist", "text": "They're open until 10 PM. But just in case this happens again, you should also contact your embassy. Here's the number for the US Embassy in Rome." },
                { "speaker": "You", "text": "Thank you so much. I was so worried!" }
              ]
            },
            {
              "id": "stolen_wallet",
              "title": "Stolen Wallet - Police Report",
              "brief": "Report theft to authorities effectively. File a police report and cancel cards.",
              "dialogue": [
                { "speaker": "You", "text": "Excuse me, officer? I need to report a stolen wallet." },
                { "speaker": "Police Officer", "text": "Okay, let me take down the information. When and where did this happen?" },
                { "speaker": "You", "text": "I'm not sure exactly. I was on the metro about an hour ago, and when I got off, my wallet was gone from my backpack." },
                { "speaker": "Police Officer", "text": "Was your backpack zipped closed?" },
                { "speaker": "You", "text": "I thought so, but maybe not completely. It was crowded on the train." },
                { "speaker": "Police Officer", "text": "That's a common pickpocketing method. What was in the wallet?" },
                { "speaker": "You", "text": "About €100 in cash, my credit cards, my driver's license, and some receipts." },
                { "speaker": "Police Officer", "text": "Passport?" },
                { "speaker": "You", "text": "No, thank goodness. That's in my hotel safe." },
                { "speaker": "Police Officer", "text": "Good. I'll file a report for you. You'll need this report number for your insurance claim. But first, you need to cancel your credit cards immediately. Do you have the phone numbers?" },
                { "speaker": "You", "text": "They're in my phone. I can call them." },
                { "speaker": "Police Officer", "text": "Do that right now. Here, you can use the station phone if you need to." },
                { "speaker": "You", "text": "Thank you. After I cancel the cards, what else should I do?" },
                { "speaker": "Police Officer", "text": "Check with your bank about emergency cash services. Many banks can wire money or issue temporary cards at local branches. Also, if your driver's license was your only ID, contact your embassy—they can issue emergency documents." },
                { "speaker": "You", "text": "Will you be able to find my wallet?" },
                { "speaker": "Police Officer", "text": "Honestly, it's unlikely with pickpocketing. They usually take the cash and discard the wallet. But we'll keep the report on file. Sometimes tourists find discarded wallets in trash bins near metro exits—just the cards, no cash." },
                { "speaker": "You", "text": "I understand. Thank you for your help." },
                { "speaker": "Police Officer", "text": "Here's your report number. Keep this safe. Do you need directions back to your hotel?" },
                { "speaker": "You", "text": "No, I'll be okay. Thank you, officer." }
              ]
            },
            {
              "id": "lost_phone",
              "title": "Left Phone in Taxi",
              "brief": "Recover lost items from taxis and transport services.",
              "dialogue": [
                { "speaker": "You", "text": "Hi, I think I left my phone in your taxi about 20 minutes ago." },
                { "speaker": "Taxi Company Dispatcher", "text": "Let me help you with that. Do you have the taxi number or receipt?" },
                { "speaker": "You", "text": "Yes! It's taxi number 4587. I have the receipt here." },
                { "speaker": "Taxi Company Dispatcher", "text": "Perfect. Give me one moment to contact that driver... Good news! The driver has your phone. He found it on the back seat." },
                { "speaker": "You", "text": "Oh, that's such a relief! How can I get it back?" },
                { "speaker": "Taxi Company Dispatcher", "text": "The driver is currently on another fare, but he'll return to our office at 123 Main Street in about 40 minutes. You can pick it up there." },
                { "speaker": "You", "text": "Is there an ID or something I need to bring?" },
                { "speaker": "Taxi Company Dispatcher",
                  "text": "Just the receipt you have—that proves you were the passenger. There's no charge for returning lost items."
                },
                { "speaker": "You", "text": "Thank you so much! I was panicking." },
                { "speaker": "Taxi Company Dispatcher", "text": "It happens all the time. We're just glad the driver found it. Our office is open until 8 PM." },
                { "speaker": "You", "text": "I'll be there before then. Thanks again!" }
              ]
            }
          ]
        },
        {
          "id": "finding_toilet",
          "name": "Finding Toilet",
          "conversations": [
            {
              "id": "asking_passerby",
              "title": "Asking Passerby for Directions",
              "brief": "Find public restrooms quickly when needed.",
              "dialogue": [
                { "speaker": "You", "text": "Excuse me, is there a public restroom nearby?" },
                { "speaker": "Passerby", "text": "Hmm, there's not a free one close by. The nearest one is in the shopping center about five blocks that way." },
                { "speaker": "You", "text": "That's pretty far. Is there anything closer? It's quite urgent." },
                { "speaker": "Passerby", "text": "Well, there's a café right around the corner. They usually let customers use the restroom." },
                { "speaker": "You", "text": "Do I need to buy something?" },
                { "speaker": "Passerby", "text": "Technically yes, but if it's an emergency, just ask politely. Most places understand." },
                { "speaker": "You", "text": "Thank you!" }
              ]
            },
            {
              "id": "cafe_restroom",
              "title": "Requesting Restroom at Café",
              "brief": "Politely request restroom access at cafés and shops.",
              "dialogue": [
                { "speaker": "You", "text": "Excuse me, may I please use your restroom? I'm happy to buy a coffee afterward." },
                { "speaker": "Barista", "text": "Of course, no problem. It's through that door and down the hallway on your right. The code is 1234—just punch it into the keypad." },
                { "speaker": "You", "text": "Thank you so much!" },
                { "speaker": "Barista", "text": "Take your time." },
                { "speaker": "You", "text": "Thank you again. Can I get a cappuccino, please?" },
                { "speaker": "Barista", "text": "Sure! For here or to go?" },
                { "speaker": "You", "text": "To go, please." }
              ]
            },
            {
              "id": "train_station_toilet",
              "title": "Finding Paid Toilet at Train Station",
              "brief": "Navigate paid restroom facilities at stations.",
              "dialogue": [
                { "speaker": "You", "text": "Excuse me, where are the restrooms here?" },
                { "speaker": "Information Desk Attendant", "text": "Down that corridor to your left, past the ticket machines. You'll see the signs." },
                { "speaker": "You", "text": "Is there a fee?" },
                { "speaker": "Information Desk Attendant", "text": "Yes, it's €1. There's an attendant there—you pay them, or some have coin-operated turnstiles." },
                { "speaker": "You", "text": "I only have a €10 note. Can they make change?" },
                { "speaker": "Information Desk Attendant", "text": "Usually yes, but I can give you change here if you'd like." },
                { "speaker": "You", "text": "That would be great, thank you!" },
                { "speaker": "Information Desk Attendant", "text": "Here you go. The facilities are quite clean—they're maintained regularly." },
                { "speaker": "You", "text": "Perfect, thank you!" }
              ]
            }
          ]
        },
        {
          "id": "medical_help",
          "name": "Getting Medical Help",
          "conversations": [
            {
              "id": "hotel_medical",
              "title": "Calling Hotel for Medical Assistance",
              "brief": "Get medical help when you're unwell abroad.",
              "dialogue": [
                { "speaker": "You", "text": "Hello, I'm not feeling well. I have a high fever and I'm dizzy. Can you help me?" },
                { "speaker": "Front Desk", "text": "I'm sorry you're not feeling well. Have you taken your temperature?" },
                { "speaker": "You", "text": "Yes, it's 39 degrees Celsius." },
                { "speaker": "Front Desk", "text": "That's quite high. Do you have any other symptoms? Difficulty breathing, chest pain?" },
                { "speaker": "You", "text": "No, just fever, headache, and I feel very weak." },
                { "speaker": "Front Desk", "text": "I recommend seeing a doctor. We can call a doctor to come to your room, or I can arrange transport to the nearest clinic. The clinic is faster and less expensive." },
                { "speaker": "You", "text": "How far is the clinic?" },
                { "speaker": "Front Desk", "text": "About 10 minutes by taxi. It's a private clinic with English-speaking doctors. They see tourists regularly." },
                { "speaker": "You", "text": "Okay, let's do that. But I'm not sure I can walk down to the lobby." },
                { "speaker": "Front Desk", "text": "Don't worry. I'll send someone up with a wheelchair, and we'll help you to the taxi. Do you have travel insurance?" },
                { "speaker": "You", "text": "Yes, I do." },
                { "speaker": "Front Desk", "text": "Perfect. Bring your insurance card and passport. The clinic will need those. I'm calling a taxi now, and someone will be at your room in five minutes." },
                { "speaker": "You", "text": "Thank you so much." },
                { "speaker": "Front Desk", "text": "Of course. We'll take care of you." }
              ]
            },
            {
              "id": "pharmacy_visit",
              "title": "Visiting Pharmacy for Medication",
              "brief": "Get appropriate medication at foreign pharmacies.",
              "dialogue": [
                { "speaker": "You", "text": "Hello, I have a terrible headache and stomach pain. Do you have something for that?" },
                { "speaker": "Pharmacist", "text": "How long have you had these symptoms?" },
                { "speaker": "You", "text": "Since this morning. I think maybe I ate something bad last night." },
                { "speaker": "Pharmacist", "text": "Are you having diarrhea or vomiting?" },
                { "speaker": "You", "text": "A little nausea, but no vomiting yet." },
                { "speaker": "Pharmacist", "text": "It could be food poisoning or stomach flu. I can give you something for the pain and nausea. Are you allergic to any medications?" },
                { "speaker": "You", "text": "No allergies." },
                { "speaker": "Pharmacist", "text": "Okay. Take this for the stomach—one tablet every six hours. And this for the headache—as needed, but no more than four per day. Drink plenty of water." },
                { "speaker": "You", "text": "Should I see a doctor?" },
                { "speaker": "Pharmacist", "text": "If the symptoms get worse, if you develop a fever over 38.5°C, or if you can't keep liquids down, yes—go to a doctor or emergency room. But if it's mild food poisoning, this should help within 24 hours." },
                { "speaker": "You", "text": "How much is this?" },
                { "speaker": "Pharmacist", "text": "€12.50 total." },
                { "speaker": "You", "text": "Can I pay by card?" },
                { "speaker": "Pharmacist", "text": "Yes, we accept cards. Here's a receipt—keep it for your travel insurance." },
                { "speaker": "You", "text": "Thank you. One more question—do you have oral rehydration salts?" },
                { "speaker": "Pharmacist", "text": "Yes, good idea! Here, mix this with water. It will help replace electrolytes. That's €3 more." },
                { "speaker": "You", "text": "Perfect, I'll take it." }
              ]
            },
            {
              "id": "emergency_room",
              "title": "Emergency Room Visit",
              "brief": "Navigate emergency medical situations for yourself or companions.",
              "dialogue": [
                { "speaker": "You", "text": "Help! My friend fell and hurt her ankle badly. She can't walk." },
                { "speaker": "ER Nurse", "text": "Okay, stay calm. Bring her to the registration desk. How did she fall?" },
                { "speaker": "You", "text": "She tripped on the stairs. Her ankle is swelling up quickly." },
                { "speaker": "ER Nurse", "text": "Can she move her toes?" },
                { "speaker": "You", "text": "Can you wiggle your toes?" },
                { "speaker": "Friend", "text": "Yes, but it hurts a lot." },
                { "speaker": "ER Nurse", "text": "That's good. Let's get her into a wheelchair. We'll take her for X-rays. I need her passport and insurance information." },
                { "speaker": "You", "text": "Here's her passport. She has travel insurance—here's the card." },
                { "speaker": "ER Nurse", "text": "Perfect. What's her date of birth?" },
                { "speaker": "You", "text": "March 15, 1995." },
                { "speaker": "ER Nurse", "text": "And what's your relationship to the patient?" },
                { "speaker": "You", "text": "We're traveling together—we're friends." },
                { "speaker": "ER Nurse", "text": "Okay. You can stay with her. The doctor will see her shortly. We need to rule out a fracture." },
                { "speaker": "You", "text": "How long will this take?" },
                { "speaker": "ER Nurse", "text": "Registration is quick, then X-rays take about 20 minutes, and the doctor will review them. Probably about an hour total, maybe less since it's not too busy right now." },
                { "speaker": "You", "text": "Should we call the insurance company?" },
                { "speaker": "ER Nurse", "text": "Yes, good idea. The number is on the back of the card. They'll give you a claim number. Keep all receipts and medical reports." },
                { "speaker": "You", "text": "Thank you. We really appreciate your help." },
                { "speaker": "ER Nurse", "text": "Of course. Your friend will be okay. Let's get her comfortable." }
              ]
            }
          ]
        }
      ]
    }
  ]
};