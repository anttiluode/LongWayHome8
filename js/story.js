/* Emoji Isles: The Long Way Home 7. Everything anybody says.
   The planet is 28 years of messages between two people. Every creature on it was once sent by one of them. */
(function (root) {
"use strict";

/* The years, once around the planet. s: where each one begins (0..1 along the road). */
const YEARS = [
  { y: 1998, s: 0.000, n: "Hello, is this thing on" },
  { y: 2001, s: 0.115, n: "Nothing in particular, until four in the morning" },
  { y: 2005, s: 0.240, n: "The house" },
  { y: 2011, s: 0.355, n: "Milk" },
  { y: 2016, s: 0.475, n: "Six days of clouds" },
  { y: 2019, s: 0.595, n: "Fine" },
  { y: 2022, s: 0.700, n: "Two houses" },
  { y: 2026, s: 0.800, n: "What year is it" },
  { y: 0, s: 0.900, n: "" },
];

const FACES = {
  bob: ["👨‍💻", "👨", "👨", "👨", "🧔", "🧔", "👨‍🦳", "👴", "👴"],
  alice: ["👩‍💻", "👩‍💻", "👩", "👩", "👩", "👩", "👩‍🦳", "👵", "👵"],
  olsen: Array(9).fill("👨‍🦲"),
};

/* way: how it makes friends. still = stand beside it, hop = jump beside it, chase = run after it, treat = snack, story = part of the tale
   from: who sent it. msg: the message it was. Nobody can read it until the last walk. */
const F = (e, n, ch, t, lat, way, size, from, msg, hi, join, chat, seen, end, o) => Object.assign({ e, n, ch, t, lat, way, size, from, msg, hi, join, chat, seen, end }, o);
const FRIENDS = {
  mouse: F("🐭", "Crumb", 0, 0.66, -7, "still", 0.7, "bob", "I thought you might like a mouse.", "is very small and very brave. Stand still.", "I have been preparing for this expedition my entire life. I am three minutes old.",
    ["Left. No. The other one.", "I've drawn that. Badly.", "My legs are doing twice as many steps as yours.", "Are we lost, or is this it?", "I've put you on the map. You're the round bit."], "The mouse! I never knew why I sent a mouse.", "I'm going to need another piece of paper."),
  bunny: F("🐰", "Bunbun", 0, 0.8, 14, "hop", 0.95, "alice", "I can't sleep. Count this. There is only one, so it won't take long.", "only trusts people who can jump.", "One.", ["One. I've been counted.", "Hop. Sorry. Hop."], "One! Did it work? She said it didn't work.", "They sleep fine now. I checked. One."),
  cow: F("🐄", "Moochi", 0, 0.2, -19, "still", 1.3, "bob", "This is the view from my window. There is a cow.", "is thinking. Stand still and think too.", "Mm.", ["Mm.", "I was in a window once.", "Grass. Again. Lovely."], "I had a cow outside my window. She asked about it every day.", "There's a window here. I stand in it.", { side: 1 }),

  frog: F("🐸", "Boing", 1, 0.36, -10, "hop", 0.85, "alice", "This is what you look like in the morning.", "is rehearsing. Jump along.", "Boing. That's my whole part.", ["Boing. Was that better?", "I'm told I resemble somebody.", "I do my own stunts."], "That one's me. In the mornings.", "I was somebody's morning face. That's a career."),
  bee: F("🐝", "Buzz", 1, 0.5, 16, "chase", 0.75, "bob", "Busy today. Call you tonight.", "is late for something. Keep up!", "Can this be quick? Walk and talk.", ["I've got a flower at three.", "Circle back! I mean it. I'm going in circles.", "Tonight. I said tonight."], "I did call. I always called, that year.", "I've cleared my evening. All of them.", { fly: 1, side: 1 }),
  owl: F("🦉", "Hootie", 1, 0.62, -20, "still", 0.95, "alice", "It's four in the morning, Bob.", "is the only one awake. Stay a moment.", "Do you know what time it is? I do.", ["It's four.", "You should all be asleep.", "Who? ...Sorry. Habit."], "Four in the morning! I had work.", "It's four in the afternoon. I've been let off.", { fly: 1 }),
  octopus: F("🐙", "Inky", 1, 0.7, 9, "hop", 1.0, "bob", "Eight hugs. I counted.", "wants to dance, with all of it.", "Hold this. And this. And this.", ["I've got you. And you. And you.", "Has anyone seen my other glove? Any of them?"], "I sent her that in the middle of a meeting.", "Eight. I've used them all today. They grow back."),
  fox: F("🦊", "Ember", 1, 0.28, 21, "chase", 0.95, "alice", "You looked nice today. There. I said it.", "wants to be chased. Not caught. Chased.", "All right. But I was never here.", ["Nobody saw that.", "I'm only going the same way.", "Don't make it a thing."], "I wore that shirt until it fell off me.", "Fine. It's nice here. There. I said it."),
  duck: F("🦆", "Dave", 1, 0.46, -26, "still", 0.9, "bob", "🦆", "cannot be explained.", "Quack.", ["Quack.", "...", "Quack?"], "Dave! I don't know. It was a duck.", "Quack.", { side: 1 }),
  balloon: F("🎈", "Herbert", 1, 0.87, -7, "story", 1.4, "alice", "Happy birthday, you ridiculous man.", "is stuck in a tree.", "Tighter. Thank you. Tighter than that.", ["Oh dear.", "Is it me, or is the ground further away?", "Please don't sneeze near me.", "I can see everything from here. I'd rather not."], "My birthday! It got stuck in a tree. I could see it from the kitchen.", "Could we go a little higher?", { fly: 1 }),

  butterfly: F("🦋", "Flitter", 2, 0.34, 17, "still", 0.75, "alice", "I said yes and now I feel like this.", "lands only on people who don't move.", "Oh! Oh. Hello. Oh!", ["Oh!", "I live in a stomach, normally."], "She said yes before I'd finished asking.", "I'm back in my old place. It's very roomy.", { fly: 1 }),
  snail: F("🐌", "Zoomie", 2, 0.6, 20, "chase", 0.75, "bob", "Bringing the sofa up the stairs. Start dinner without me.", "says: catch me if you can.", "You've had practice.", ["Coming through!", "I was here before you. I left yesterday."], "That sofa's still got the mark on it.", "I got it up the stairs. It took twenty-one years.", { side: 1 }),
  bear: F("🐻", "Bruno", 2, 0.86, -18, "treat", 1.35, "alice", "Come to bed. You can be right in the morning.", "missed breakfast. By five months.", "You're very small. I'll walk behind you, so nothing else does.", ["Is it bedtime?", "I'm not asleep. I'm resting my outside."], "I was usually wrong in the morning, too.", "I sleep in the hall. Nobody gets past me to be unhappy."),

  cat: F("🐈", "Minka", 3, 0.36, 21, "treat", 0.95, "alice", "Look at this idiot.", "has never been fed. Ask anyone.", "I'll allow it.", ["You may continue.", "I was asleep on something important.", "I've been sick in a shoe. I won't say whose."], "He was sick in my shoe. I miss him terribly.", "They think it's their house.", { side: 1 }),
  turtle: F("🐢", "Tortel", 3, 0.66, -21, "chase", 0.95, "bob", "On my way. Running a little late.", "challenges you to a race.", "I was letting you win.", ["Nearly there.", "I'm not slow. I'm on the way."], "I was always nearly there.", "I arrived! Did anyone see? I ARRIVED.", { side: 1 }),
  pig: F("🐷", "Truffle", 3, 0.9, 12, "treat", 1.05, "alice", "I'm not saying who ate the whole cake. I'm just sending this.", "has eaten everything here except your snacks.", "Mm! What else are you carrying?", ["Is that a snack, or a friend?", "I had nothing to do with the cake."], "It was a small cake.", "There was a cake. I'm not saying anything."),
  crab: F("🦀", "Snippy", 3, 0.14, 24, "hop", 0.85, "alice", "I'm NOT in a mood.", "is dancing. Probably. Join in.", "I wasn't dancing. I was leaving.", ["I'm fine.", "I'm walking away. It just looks like this."], "She was in a mood.", "I'm in a mood. It's a good one. Don't tell anyone."),

  seal: F("🦭", "Blubby", 4, 0.5, -15, "treat", 1.2, "bob", "LOOK AT HIM. LOOK AT HIS LITTLE FACE.", "is hungry, and believes in you.", "👏 👏 👏", ["👏", "👏 👏", "You're doing it! You're walking!", "👏 👏 👏 That was a good step."], "The seal! She was standing right next to me!", "👏 👏 👏 👏 👏", { side: 1 }),
  penguin: F("🐧", "Wobble", 4, 0.34, 22, "hop", 0.95, "alice", "This is you on the ice.", "is dressed for a party. Show some moves.", "Finally. A party. Is this a party?", ["I'm overdressed.", "Whoops. I meant that."], "I only fell four times.", "It IS a party! I've been dressed for ten years."),
  mammoth: F("🦣", "Woolly", 4, 0.68, 24, "still", 1.7, "bob", "The man at the museum says I have his ears.", "thinks everyone left long ago. Go gently.", "Oh! There are still some of you.", ["I remember when this was all ice. It's still ice.", "Is anybody cold? I have a lot of me."], "She told everybody about the ears.", "Everyone came back. I knew if I stood here long enough.", { side: 1 }),

  potato: F("🥔", "Potato", 5, 0.5, 3, "story", 0.9, "bob", "Potato.", "is a potato.", "...", ["...", "Potato.", "It was funny."], "Yes. That was a joke. It wasn't the day for it.", "She laughed. This morning. Seven years. She was making soup, and she looked at me, and she laughed."),
  hedgehog: F("🦔", "Thistle", 6, 0.24, -11, "still", 0.8, "alice", "Your post still comes here.", "doesn't want to be a bother. Stand still.", "I'm fine out here. Really. ...All right.", ["Don't get up.", "Mind the outside of me. The inside is all right."], "I never picked it up. I should have picked it up.", "I live by the letterbox. There's always something now."),
  heart: F("❤️", "The little heart", 7, 0.322, 5.2, "story", 0.62, "bob", "Hi. I saw a seal today. It reminded me of that holiday. I hope you're doing all right.", "has somewhere to go.", "beep", ["beep", "beep beep"], "", "beep beep!"),
};
const YOU = { e: "🙂", ch: 0, from: "alice", msg: "It was nice talking to you.   :-)" };

/* The grumpy one. He is never with you. He is just always there. */
const GRUMP = { e: "😠", n: "Grump", at: { 3: [0.27, 6], 4: [0.33, -7], 5: [0.35, -9], 6: [0.8, 7], 7: [0.62, -7] },
  say: {
    3: ["No.", "I'm not coming. I don't know where you're going, and I'm not coming.", "Somebody put an empty milk carton back in the fridge. EMPTY. I was sent about it.", "I've been angry since Tuesday."],
    4: ["It's cold. I knew it would be cold.", "I'm not with you. I'm on a separate holiday."],
    5: ["I was sent a lot, this year.", "...", "It wasn't about the milk."],
    6: ["Don't look at me like that. I was only ever about milk."],
    7: ["I'm not waiting for anybody. I'm standing.", "People can stand."],
    end: ["I said I wasn't coming. This isn't coming. This is standing nearby.", "Somebody gave me some milk.", "A full one."] } };

/* People. Lines: [who, words]. ask: small answers you can give. */
const SCENES = {
  bob98: [["bob", "Oh. Hello."], ["bob", "I'm Bob. I've got the internet now. It came on a disc."], ["bob", "I met somebody on it. Her name's Alice. She's very funny."], ["bob", "Look what she sent me. It's sideways. You have to go like this with your head."], ["bob", ":-)"], ["do", "tilt"], ["bob", "See? It's a little face! I've been looking at it for about an hour."], ["bob", "I'd like to send her something back. I've made a flower."], ["do", "flower"], ["bob", "Is a flower too much?"],
    { ask: [["🙂", [["bob", "You think it's all right? Good. It's gone now anyway. You can't get them back, that's the thing about them."]]], ["😮", [["bob", "It IS too much. It's gone now, though. You can't get them back, that's the thing about them."]]], ["🌷", [["do", "flower"], ["bob", "Another one? You're right. Two. Two is less strange than one."]]]] },
    ["bob", "She's writing. She's still writing."], ["bob", "She says it's lovely, and next time could it be something with legs."], ["bob", "Legs."]],
  alice01: [["alice", "Hello! Sorry. I look like this because I haven't slept."], ["alice", "I was talking to Bob. Neither of us had anything to say. It took until four."], ["alice", "The first year, he sent me a mouse. I asked him why. He said he thought I might like a mouse."], ["alice", "I do like the mouse."], ["do", "mousehappy"], ["alice", "Now we send each other everything. He sent me an octopus in the middle of a meeting."], ["alice", "They get everywhere. Could you find me three of them? I'd like to see them all in one place, just once."]],
  alice01b: [["alice", "Look at you all! Oh, that's ridiculous."], ["alice", "You know, I don't think either of us has said the actual thing yet."], ["alice", "We just keep sending animals."], ["alice", "It's his birthday today. I sent him a balloon. I don't think it got very far."]],
  herbert: [["balloon", "Don't mind me. I live in this tree now."], ["balloon", "I'm a balloon. I'm afraid of heights. Yes. I'm aware."], ["mouse", "How high up are you?"], ["balloon", "Please don't tell me."], ["balloon", "If one of you could hold the string. Tightly."]],
  station: [["bob", "Oh, good. It's you. Does this look like a normal way to hold flowers?"], { ask: [["🙂", [["bob", "Thank you. I've been practising since Tuesday."]]], ["😮", [["bob", "No. I didn't think so. I've been practising since Tuesday."]]], ["💐", [["bob", "Behind my back? And then, what, they just appear?"], ["bob", "That's very good."]]]] },
    ["bob", "It's her train. She's on it. She's actually on it."], ["bob", "Three years we've been talking, and I don't know how tall she is."], ["do", "train"], ["", "Lots of people get off. Every one of them is Alice, for a second."], ["do", "meet"], ["alice", "Bob?"], ["alice", "Why is your head like that?"], ["do", "bobtilt"], ["bob", "Sorry. Habit."], ["do", "tilt"], ["alice", "There you are."], ["do", "both"], ["mouse", "They've stopped sending things."], ["balloon", "They're using their mouths."]],
  bench05: [["bob", "We've bought a house. Well. The bank has."], ["alice", "Bob wants it red."], ["bob", "Alice wants it yellow."], ["alice", "We've reached a compromise."], ["bob", "We're having it yellow."], ["alice", "It came with a kettle. It whistles when it isn't boiling."], ["bob", "It's excited."], ["do", "oneheart"], ["alice", "He's sitting right next to me, and he's just sent me a heart."], ["bob", "Did you get it?"], ["alice", "So I'm sending him seventeen."], ["do", "hearts"], ["bob", "The paint's gone up with them."], ["alice", "Could you fetch it down? You look bouncy."]],
  paint05: [["do", "yellow"], ["bob", "That's very yellow."], ["alice", "Yes."], ["bob", "I love it."], ["alice", "You hate it."], ["bob", "I love it from the inside."]],
  bob11: [["bob", "You couldn't do me a favour? She's sent me a list."], ["bob", "Milk. Apples. And she saved me the last piece of pizza, and I've put it down somewhere."], ["bob", "We don't send each other so much these days. She's usually in the next room."]],
  bob11b: [["bob", "Milk, apples, pizza. You're a marvel."], ["bob", "Now. Listen. I'm going to send her the cat."], ["do", "laugh"], ["bob", "There."], ["bob", "I could just go in. But I like hearing it through the wall."]],
  dinner: [["bob", "The power's out."], ["do", "dark"], ["alice", "He's made a restaurant."], ["bob", "It's cereal. But there's a candle."], ["alice", "There's a menu."], ["bob", "It says cereal."], ["mouse", "I'll have the cereal."], ["bob", "Excellent choice."], ["alice", "Is it always this full?"], ["bob", "You have to book. Years ahead."], ["do", "lamps"], ["", "At about nine, all the lights in the house come back on."], ["", "They both look at it."], ["alice", "Don't."], ["bob", "I wasn't going to."], ["do", "stay"]],
  olsen05: [["olsen", "It's you, isn't it. The beeping."], ["olsen", "Beep, beep, beep. Until four in the morning. I live next door."], ["olsen", "And now there's a guitar. I knocked on the wall. They knocked back. In time."], ["olsen", "No, I'm not coming along. Put that apple away."]],
  olsen11: [["olsen", "Now there's laughing as well. Through the wall. Every evening."], ["olsen", "I've written a letter of complaint. There's a heart on it. There wasn't one when I wrote it."], ["olsen", "And they keep leaving pizza outside my door. I ate it. I was furious."]],
  olsen22: [["olsen", "It's quiet now."], ["olsen", "Seventeen years I asked them to be quiet."], ["olsen", "..."], ["olsen", "I don't care for it."]],
  olsenEnd: [["olsen", "I was only passing."], ["olsen", "With a cake."], ["olsen", "It isn't a nice cake. It's a normal cake."], ["do", "laugh"], ["olsen", "They're laughing again. Listen to that. Dreadful."], ["olsen", "Don't tell them to stop."]],
  alice16: [["alice", "We came to see the northern lights."], ["alice", "It's been cloudy for six days."], ["alice", "But we did see a seal! Bob was beside himself. He sent me forty-three pictures of it."], ["alice", "I was standing next to him."], ["alice", "He's still down there, the seal. He looked hungry. Would you?"]],
  bob19: [["bob", "Oh. Hello. You again."], ["bob", "Alice says I don't listen. I do listen."], ["bob", "Sorry, what did you say?"], { ask: [["beep", [["bob", "Right. Yes. No, I heard that."]]], ["...", [["bob", "You see? Nobody says anything. And then I haven't listened."]]]] }, ["bob", "I was going to send her something funny. I had it all ready."], ["bob", "It didn't seem like the moment."]],
  potato: [["", "It's a potato."], ["mouse", "Who sends a potato?"], ["balloon", "I think it was meant to be funny."], ["potato", "It was."], ["", "Nobody says anything for a while. Then you all move up a bit, and there's room."]],
  alice19: [["alice", "Bob keeps asking me what's wrong. I say, nothing. He says, all right."], ["alice", "I wish he wouldn't say all right."], ["alice", "..."], ["alice", "Oh. I know you."], ["do", "mousehappy"], ["alice", "He sent me a mouse, once."]],
  bob22: [["bob", "We separated last spring."], ["bob", "She kept the house. I think that was right. It was always hers. It was so yellow."], ["bob", "I painted this one myself."], ["bob", "I wonder if she's still got that kettle."]],
  alice22: [["alice", "Bob finally got his red house. I saw a picture."], ["alice", "It's a horrible colour."], ["alice", "It suits him."], ["do", "kettle"], ["alice", "That's nothing. It isn't boiling."]],
  bob26: [["bob", "Do you know what year it is?"], ["bob", "Is it? Goodness."], ["bob", "Where did you find all these?"], ["seen", ""], ["bob", "I wrote to Alice. A good while ago now. I asked her how she was."], ["bob", "She never answered."], ["bob", "I suppose that's an answer too."], ["bob", "There's not much further on. It goes quiet. I shouldn't bother, if I were you."]],
  heart1: [["alice", "Hello."], ["alice", "Goodness. There are a lot of you."], ["alice", "Bob sent me that one. And that one. And, oh, him. Forty-three times."], ["alice", "The balloon was from me."], ["alice", "I kept everything, you see. People think you put it all out with the bins."], ["alice", "I've been waiting for a message from Bob."], ["alice", "He used to write every day. Then he didn't. So I thought, well. He's got his red house. He's all right."], ["alice", "I write to him, most nights. Then I delete it. It's late, and he'd be asleep."], ["mouse", "But he DID write."], ["balloon", "He said he wrote."], ["mouse", "Then where is it?"]],
  drafted: [["mouse", "There's somebody back here."], ["heart", "beep"], ["", "Bob has fallen asleep, with the telephone in his hand. It's still lit."], ["do", "draft"], ["balloon", "He never pressed it."], ["mouse", "He said he did."], ["balloon", "I think he wrote it so many times that he remembers sending it."], ["heart", "beep"], ["", "It waits. It seems to think it's somebody's turn."], ["do", "answer"], ["heart", "beep beep!"], ["", "It takes your hand. You haven't got hands. It takes it anyway."], ["mouse", "Alice is just over there. Past the quiet bit. Come on!"], ["", "The little heart looks at the empty years, and doesn't move."], ["", "It has tried that way. It got quite far. Then it was too quiet, and it came back."], ["mouse", "..."], ["mouse", "There's another way. It's longer."], ["mouse", "I've got a map."]],
  heart2: [["alice", "You came back. From the other side!"], ["alice", "Who's this?"], ["heart", "beep"], ["do", "give"], ["alice", "Oh."], ["alice", "Oh, Bob."]],
  home: [["bob", "It's yellow."], ["alice", "The door's red."], ["bob", "We've reached a compromise."], ["alice", "You're still wearing that jumper."], ["bob", "Forty-three was too many."], ["alice", "It wasn't enough."], ["do", "nothing"], ["", "Nobody says anything for a bit. It's a nice sort of nothing."], ["alice", "Oh, look. It's you!"], ["alice", "Bob, look. It's the first one. The very first one I sent."], ["bob", "So it is."], ["do", "tilt"], ["alice", "Your head's doing it again."], ["bob", "I looked at that for about an hour, the first time."], ["bob", "I'd have looked longer. My mum needed the phone."]],
};
/* what they say when you come by again */
const AGAIN = {
  bob98: ["Legs. Right. What has legs?", "Is this the 'any' key?", "She's typing. Or it's broken. No, she's typing."], alice01: ["Three! Any three. Not wasps.", "He just sent me the word 'hello' again."], alice01b: ["Did you find the balloon? It'll be up something.", "I wrote 'happy birthday'. Then I wrote 'you ridiculous man', so he wouldn't think I meant it."],
  station0: ["It isn't today. I'm just practising.", "Is this platform one? There's only one. It must be."], station: ["I'm just making sure she's real.", "He's shorter than his typing."],
  bench05: ["The paint is up there. On top of all that.", "Seventeen may have been a lot."], paint05: ["He's already told four people it was his idea.", "You can hear the kettle from here."], bob11: ["Milk, apples, and the pizza I put down.", "She's in the next room. I can hear her turning pages."], bob11b: ["Sh. She might do it again."], dinner: ["We're closed. Bob's washing up. In the dark.", "He's written 'more cereal' under 'pudding'."],
  olsen05: ["Haven't you got somewhere to be?"], olsen11: ["I'm not listening. It's just that it's coming through the wall."], olsen22: ["You could beep a bit. If you wanted. I shan't complain."], olsenEnd: ["It's a normal cake.", "Three slices. I counted. I'm not complaining. There's more."],
  alice16: ["They're nice clouds, to be fair.", "If you see Bob, he's showing somebody the seal."], bob19: ["I'm listening. I am.", "It was a potato. I was going to send her a potato."], alice19: ["All right, he says.", "Look after that mouse."], bob22: ["It's very quiet, a red house.", "I can see her light from here, evenings."], alice22: ["It's only the kettle.", "I can see his light from here. I don't look."],
  bob26: ["Quiet, isn't it.", "I ought to go in. In a minute."], heart1: ["I'll be here.", "It's very warm, isn't it? I never know what to do with it all."], home: ["Stay as long as you like. There's cake. Mr Olsen was only passing.", "We're just having coffee. It's been six hours.", "Bob's put milk in the kettle. I'm not going to say anything.", "The kettle's on. It isn't boiling.", "I saw a dog today that looked like a bus."],
};
/* On entering a year, what Crumb writes on his map */
const ARRIVE = [null, [["mouse", "There's MORE of it. Nobody said there was more."]], [["mouse", "I'll need the red pencil."], ["balloon", "Have you got a red pencil?"], ["mouse", "No."]], [["mouse", "Shops. I've written 'shops'."]], [["mouse", "The ground has gone wrong."], ["balloon", "I can see my breath. I'm MOSTLY breath."]], [["mouse", "There's a bit here I can't draw."], ["mouse", "There isn't anything on it."]], [["mouse", "Two houses."], ["mouse", "I'll draw them close together. It's only a map."]], [["mouse", "I'm nearly at the edge of the paper."]], [["mouse", "That isn't on any map."]]];

/* Crumb, when you have been stuck for a while. [seconds of being stuck, words]. If you are doing fine you never hear these */
const HELP = {
  climb: [[40, "I think you bounce on the small one first. I've drawn it."], [75, "Small one, middle one, big one. Hold jump while you bounce."], [120, "Aim while you're in the air. Herbert will help, if you keep holding."]],
  chase: [[14, "Don't stop! Stay right behind. I think it LIKES it."], [35, "Closer. Nearly touching. Keep running for a bit."]],
  back: [[18, "Not that way. Back past Bob, and all the way round."], [45, "It's the way we came. I've got it all on the map. Follow the arrow."]],
};

/* Loose messages lying about, by year */
const LETTERS = [
  [["B hello is this alice", "A It depends. Is this Bob?"], ["A Do you like cheese?", "B yes", "A Good. That's all I had prepared."], ["B have to go my mum needs the phone"], ["A You type very slowly.", "B i am choosing the words"], ["B brb", "A What does that mean?", "A Bob?", "A BOB?"]],
  [["B Are you asleep?", "A Yes."], ["A What are you doing?", "B Nothing. You?", "A Nothing.", "B Great."], ["B I saw a dog today that looked like a bus."], ["A You hang up.", "B No, you.", "A (forty-one minutes)"], ["A I told my mother about you.", "B What did you say?", "A That you saw a dog that looked like a bus."], ["B I've got a ticket. Friday.", "A What if I'm strange in real life?", "B I'm counting on it."]],
  [["A Where do you want the sofa?", "B Where do you want it?", "A Where it is.", "B That's lucky."], ["B There's a spider in the bath.", "A Give him my regards."], ["B Will you", "B Sorry, pressed it too early", "A Yes", "B I was going to ask about Saturday", "A Yes to that too."], ["A I can hear you singing.", "B No you can't."], ["B Look out of the window!", "A Why are you waving a spade?", "B Why aren't you?"]],
  [["A Could you get some milk?"], ["B What time are you home?", "A Six.", "A Seven."], ["A The cat's been sick in your shoe.", "B Which one?", "A Which one would you like?"], ["A I saved you some pizza."], ["A Are you in the shed?", "B No.", "A I can see you in the shed."], ["B The boiler man came.", "A And?", "B He's gone."]],
  [["B 🦭", "A I'm standing next to you.", "B 🦭"], ["B Clouds again.", "A They're nice clouds."], ["A Your feet are cold.", "B Yours are colder.", "A I know. That's why they're on you."], ["B I think I saw a green bit!", "A That was the petrol station."], ["B Best holiday I've ever had.", "A We didn't see anything.", "B I know."]],
  [["A OK."], ["B Fine."], ["A I'll do it."], ["B Did I do something?", "A No."], ["B Potato.", "A What?", "B Nothing."]],
  [["A Your post is here.", "B I'll come by.", "A I can send it on.", "B All right."], ["B Do you still have the number for the boiler man?"], ["A Happy birthday.", "B Thank you."], ["B Is the cat all right?", "A He looks for you in the shed."]],
  [["B is typing", "B is typing", "B is typing"]],
  /* inside the heart: what she wrote, most nights */
  [["A I heard somebody laughing in the street. It wasn't you."], ["A The kettle did the thing again. You'd have done the impression."], ["A Do you remember the potato?"], ["A I'm not angry. I looked for it this morning, and it had gone."], ["A It's snowing. That's all. I just wanted to tell you."]],
];

/* Hints: H, or the ? button. Crumb also says one by himself if you have been after the same thing for a long time.
   WAYS: beside a creature you don't know yet. GOALS: the start of the words by the arrow at the top. ("You" speaks before there is a Crumb.) */
const WAYS = { still: "That one is shy. Walk up close, then don't move at all. Count to three.", hop: "That one likes jumping. Stand close and jump three times.", chase: "That one wants to be chased. Run right behind it and keep going.", treat: "That one's hungry. Pick up a snack from the grass, then come close and press E." };
const GOALS = [["Somebody is sitting", "Follow the arrow at the top. Close to somebody, press E to talk."], ["Something moved", "Go close to the tree, then stand quite still."],
  ["Somebody is laughing", "Alice is by the road, at a desk. Follow the arrow."], ["Find any three", "Any three will do. Some want you still, some want jumping, some want chasing. Get close, it says which."], ["Show Alice", "Back to Alice's desk. She'll want to see them."], ["A balloon", "There's a red balloon in a big tree. Stand under it."],
  ["A bench", "They're both on a bench. Go and say hello."], ["Bob, on a platform", "He's at the end of the year, by the railway. He's holding flowers."], ["The paint", "Jump on a small heart. Keep hold of jump and it throws you higher. Then on to the next heart. The bucket floats over the tallest one."], ["Bring them", "The bench again. They're waiting for that paint."],
  ["Bob, outside", "Bob's in front of the yellow house."], ["Shopping", "Just walk over it and it's yours. The arrow points at the next one."], ["Bring Bob", "Everything's in the basket. Back to Bob."], ["All the lights", "Look for the candle. It's further along the road."],
  ["Alice, on a hill", "She's up on the snowy hill, not far off the road."], ["A hungry seal. Find", "Snacks lie about in the snow. Fish, mostly. Walk over one."], ["A hungry seal", "Go close to the seal and press E to share. He'll want two, I should think."], ["A fire", "There's a camp fire down the road. Everybody could do with a sit."],
  ["Bob", "Bob's by the road."], ["Something, in", "There's something small and round on the road. Go and look."], ["Alice. It's", "It's a long, straight way. She's at the end of it."], ["A red house", "The red house is up on one side of the valley."], ["•", "I think we wait a bit. I don't know what for."], ["A yellow house", "The yellow house is across the valley."], ["Somebody on", "There's a bench, a bit further on."],
  ["Further on", "Straight on, to the big heart. There's a door in it."], ["Back to Bob", "Back to Bob's bench. Look behind it."], ["The long way", "The other way. Back past everything, all the way round."], ["Alice", "In at the door. She's inside."],
  ["Somebody is waving", "They're on the bench by the yellow house."], ["Crumb wants", "Meet me at the top of the little hill. It has to be the hill."], ["", "Nothing needs doing. We could just walk about."]];

/* Talk among the friends while you walk. who has to be there is simply who speaks. c: only in that year. Each happens once. */
const DUOS = [
  [["mouse", "I've added a tree to the map."], ["mouse", "And another tree."], ["mouse", "I'm going to write 'trees' and leave it at that."]],
  [["mouse", "If we get lost, stay where you are. I'll also be there."]],
  [["bunny", "Do you ever just hop?"], ["mouse", "I'm eight centimetres tall. To me, everything is a hop."]],
  [["bee", "Are you coming to the meeting?"], ["cow", "I'm in a field."], ["bee", "We can do it in a field."]],
  [["frog", "To hop, or not to hop."], ["mouse", "You just did."], ["frog", "That's called range."]],
  [["owl", "I know a lot about mice."], ["mouse", "Why are you looking at me like that?"], ["owl", "I've given it up. It's only facts now."]],
  [["fox", "This is a bit awkward, isn't it."], ["bunny", "Only if you make it awkward."]],
  [["fox", "Race you to that tree."], ["fox", "I won."], ["mouse", "I hadn't put my pencil away."]],
  [["balloon", "How high are we?"], ["mouse", "We're on the ground."], ["balloon", "Yes, but how high is the ground?"]],
  [["mouse", "What's inside you?"], ["balloon", "Air."], ["mouse", "Me too, a bit."]],
  [["octopus", "Which hand would you like to hold?"], ["bee", "I haven't got time for this."], ["octopus", "That's all right. I've got one to spare."]],
  [["bear", "Wake me when we get there."], ["mouse", "You're walking."], ["bear", "I'm very good at it."]],
  [["pig", "Is the map edible?"], ["mouse", "It's paper."], ["pig", "That wasn't a no."]],
  [["pig", "What does your company make?"], ["bee", "Honey."], ["pig", "I'd like to invest my mouth."]],
  [["turtle", "Too fast for you?"], ["mouse", "I've sat down twice."]],
  [["snail", "We meet again."], ["turtle", "Tomorrow, then. Same place?"], ["snail", "I'll set off now."]],
  [["mouse", "Why do you walk like that?"], ["crab", "Like what? You're the one going round the world sideways."]],
  [["cat", "The small one is mine."], ["mouse", "In what way?"], ["cat", "I haven't decided."]],
  [["duck", "Quack."], ["owl", "He has a point."]],
  [["seal", "👏"], ["mouse", "What was that for?"], ["seal", "You were walking."]],
  [["seal", "👏"], ["frog", "Finally. An audience with taste."], ["mouse", "He clapped at a stump."], ["frog", "With TASTE."]],
  [["seal", "👏 👏"], ["balloon", "Please don't do that so near me. I'm a balloon."]],
  [["seal", "👏"], ["octopus", "👏 👏 👏 👏"], ["seal", "I've been doing it by hand all these years."]],
  [["mammoth", "Small one. Are you still there?"], ["mouse", "I'm on your foot."], ["mammoth", "Good. Stay on the foot."]],
  [["penguin", "Am I overdressed?"], ["cow", "I'm not wearing anything."], ["penguin", "I didn't like to say."]],
];

/* The sky. What they send each other while you are walking about in it, year by year. Everything that comes down stays.
   A line: [who, words, seconds before it comes, what falls, how many]. "..." = somebody is typing. "" = nothing comes. "ha" = a laugh through a wall.
   Watch the seconds. Nobody in the game ever mentions them. */
const SKY = [
  [ { m: [["B", "I've done another flower.", 0, "🌼"], ["A", "Is it for me?", 2], ["B", "It's for you.", 1.8]] },
    { m: [["A", "What can you see from where you are?", 0], ["B", "A wall.", 2], ["A", "Send me the wall.", 1.6], ["B", "🧱", 1.6, "🧱"]], q: [["mouse", "A brick fell on my map."]] },
    { m: [["B", "Good night.", 0, "🌙"], ["A", "Good night.", 1.4, "🌙"], ["B", "Are you still there?", 2.6], ["A", "Yes.", 0.8]] } ],
  [ { m: [["B", "Are you there?", 0, "🍒"], ["A", "Are you there?", 0.05]], q: [["mouse", "They said it at the same time."]] },
    { m: [["A", "🍓", 0, "🍓"], ["B", "🍓🍓", 0.8, "🍓", 2], ["A", "🍓🍓🍓", 0.8, "🍓", 3], ["B", "I can keep this up all night.", 1.4]], q: [["bunny", "Six. That's MORE than one."]] },
    { m: [["B", "I sang at work. Out loud.", 0, "🎤"], ["A", "What did they say?", 0.7], ["B", "They asked me to stop.", 1.2]] },
    { m: [["B", "It's a WHALE, Alice! You're missing the WHALE!", 0, "🐋"], ["A", "I'm in a meeting, Bob.", 0.8]], q: [["mouse", "I'm going to need a bigger pencil."]] },
    { m: [["A", "I've cooked something.", 0, "🥘"], ["B", "What is it?", 0.7], ["A", "We don't know.", 1.3]] },
    { m: [["B", "Three years, and I've never heard you laugh.", 0], ["A", "I'm doing it now.", 0.9, "🎶"]] } ],
  [ { m: [["B", "Home.", 0], ["A", "❤️", 0.7, "❤️"]] },
    { m: [["A", "Don't lose this.", 0, "🔑"], ["B", "I've lost it.", 0.8]] },
    { m: [["A", "I've named the spider.", 0, "🕷️"], ["B", "What?", 0.9], ["A", "Gerald.", 0.9]] },
    { m: [["B", "Home.", 0], ["A", "❤️", 0.7, "❤️"]] },
    { m: [["B", "I've fixed the tap.", 0, "🚰"], ["A", "The other one's started.", 1.4, "🚰"]] },
    { m: [["B", "Home.", 0], ["A", "I know. I can see you waving.", 0.7, "❤️"]] } ],
  [ { m: [["B", "Home.", 0], ["A", "❤️", 1.6, "❤️"]] },
    { m: [["A", "I've got milk.", 0, "🥛"], ["B", "I've got milk.", 1.2, "🥛"], ["A", "We've got milk.", 1.6]] },
    { m: [["B", "He's in the sink again.", 0, "🧼"], ["A", "ha", 1.1]] },
    { m: [["B", "Home.", 0], ["A", "❤️", 4.5, "❤️"]] },
    { m: [["B", "Whose turn is it? I'm sending rock. Send yours.", 0, "🪨"], ["A", "Paper.", 2, "📄"]] },
    { m: [["A", "Did you move my book?", 0, "📖"], ["B", "I'm sitting on it.", 2.4]] },
    { m: [["B", "Home.", 0], ["A", "...", 3], ["A", "👍", 4]] } ],
  [ { m: [["B", "🦭", 0, "🦭", 3], ["A", "I'm standing next to you.", 0.7]] },
    { m: [["B", "Home.", 0], ["A", "It's a tent, Bob.", 0.6, "⛺"], ["B", "I know.", 0.8], ["A", "❤️", 0.4, "❤️"]] },
    { m: [["B", "🦭🦭🦭", 0, "🦭", 7], ["A", "Bob.", 0.8]], q: [["mouse", "I can't draw this fast."]] },
    { m: [["B", "I've made a snowman.", 0, "⛄"], ["A", "Mine's bigger.", 0.7, "⛄"]] },
    { m: [["B", "🦭🦭🦭🦭🦭🦭", 0, "🦭", 14], ["A", "BOB.", 0.8]], q: [["seal", "👏 👏 👏 👏"]] },
    { m: [["B", "Last one.", 0, "🦭"], ["B", "🦭🦭🦭🦭🦭🦭🦭🦭", 1.2, "🦭", 18], ["A", "❤️", 0.5, "❤️"]] } ],
  [ { m: [["B", "Home.", 0], ["A", "...", 2.2], ["A", "OK.", 2.8]] },
    { m: [["B", "Home.", 0], ["A", "...", 3], ["A", "", 2.6]] },
    { m: [["B", "...", 0], ["B", "", 2.6]] },
    /* always the last, and only after Alice: it comes down alone, in front of you */
    { m: [["B", "Do we need milk?", 0, "🥛"], ["A", "", 6.4]] } ],
  /* two houses. the words are from the platform */
  [ { m: [["B", "I'm at the shop. Did you want anything?", 0], ["B", "Sorry. Habit.", 3.4], ["A", "...", 2.6], ["A", "", 3.4]] } ], [],
];
const SEALS = 43;
/* And afterwards. It goes round and round. That's the idea */
const AFTER = [
  { m: [["B", "Do we need milk?", 0, "🥛"]] },
  { m: [["A", "We have milk.", 0]], q: [["mouse", "Something fell out of the sky."], ["mouse", "SOMETHING FELL OUT OF THE SKY."]] },
  { m: [["B", "We have more milk now.", 0, "🥛", 3]], q: [["mouse", "I'll get my pencil."]] },
  { m: [["B", "🦭", 0, "🦭"], ["A", "That's forty-four.", 0.9]], q: [["seal", "👏"]] },
  { m: [["B", "Home.", 0], ["A", "You've only been to the letterbox.", 0.7, "❤️"]] },
  { m: [["A", "Gerald's back.", 0, "🕷️"], ["B", "Give him my regards.", 0.9]] },
  { m: [["B", "Potato.", 0, "🥔"], ["A", "ha", 0.8]], q: [["potato", "Twice."]] },
  { m: [["A", "I can't find my glasses.", 0, "👓"], ["B", "They're on your head.", 0.9], ["A", "Both pairs?", 1.1, "👓"]] },
  { m: [["A", "It's four in the morning, Bob.", 0, "🌙"], ["B", "I know. I'm right here.", 0.8]], q: [["owl", "It's four."]] },
  { m: [["B", "Home.", 0], ["A", "❤️", 0.5, "❤️"]] },
  { m: [["B", "What has legs?", 0], ["A", "Nearly everything.", 1, "🦒"]] },
  { m: [["A", "A cat's moved in.", 0, "🐾"], ["B", "Whose?", 0.8], ["A", "Ours, he says.", 1]] },
  { m: [["B", "Are you asleep?", 0], ["A", "Yes.", 0.3]] },
  { m: [["B", "I saw a bus today that looked like a dog.", 0, "🚌"], ["A", "Finally.", 0.8]] },
  { m: [["A", "Nothing to report.", 0, "🌼"], ["B", "Nothing here either.", 0.8, "🌼"]] },
  { m: [["B", "Are you there?", 0, "🍒"], ["A", "Are you there?", 0.05]] },
  { m: [["B", "Home.", 0], ["A", "❤️", 0.5, "❤️"]] },
];

/* The two telephones, at the end. dots: seconds of typing. stop: starts, and gives up */
const PHONES = [
  { t: "In a kitchen, a telephone lights up.", w: 3.5 },
  { b: "Hi." }, { b: "I saw a seal today. It reminded me of that holiday." }, { b: "I hope you're doing all right." }, { b: "❤️", w: 4.5 },
  { a: "Forty-three photographs, Bob.", dots: 3, w: 3 },
  { b: "You counted.", dots: 2 }, { a: "I kept them.", dots: 2, w: 3 },
  { a: "I'm all right. How are you?", dots: 1.6, w: 1.5 },
  { b: null, dots: 2.4 }, { b: null, dots: 1.8, w: 1.2 },
  { b: "Would you like to have coffee some time?", dots: 3, w: 2.5 },
  { a: null, dots: 2.2, w: 1.4 }, { a: "The kettle's on.", dots: 1.6, w: 2.4 },
  { b: "Is it boiling?", dots: 1.4 }, { a: "No.", dots: 0.8, w: 2.6 },
  { b: "Do you need milk?", dots: 1.4 }, { a: "Yes. A full one.", dots: 1.4, w: 2.4 },
  { b: "On my way. Running a little late.", dots: 1.8, w: 2.6 },
  { a: "🙂", dots: 1.2, w: 6 },
  { b: "Home.", w: 0.1 }, { a: "❤️", w: 5 },
];
const THANKS = ["Story and music by Antti Luode, with Astra", "Music made with Suno", "Built with Claude", "", "For everybody with something in drafts."];

root.Story = { YEARS, WAYS, GOALS, DUOS, FACES, FRIENDS, YOU, GRUMP, SCENES, AGAIN, ARRIVE, LETTERS, PHONES, THANKS, HELP, SKY, SEALS, AFTER };
if (typeof module !== "undefined") module.exports = root.Story;
})(typeof window !== "undefined" ? window : globalThis);
