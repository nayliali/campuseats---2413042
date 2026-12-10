# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
    Building imperatively means create manually and update elements with code. Declarative Ui means we just describe what the UI 
    should look like and React handles the DOM updates for us.

2. Why must a component name start with a capital letter?
    To tell apart from a regular HTML tag

3. What does a fragment <>...</> do, and why not just use a <div>?
    Fragment lets us to group many elements together. When adding <div> would mess up the layout.

4. Name one benefit of splitting the UI into small components.
    Makes code easier to reuse, test and maintain.


# Week 6 reflection
1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page.
    Name the functions in your own code that run, and say why you never call setOrders yourself.
    
    When I click the Place Order, it triggers the handlePlaceOrder function. This functon calls placeOrder(user, cart, detils) from my orders.js service file. 
    Inside placeOrders, the code groups my cart items by vendor and uses a Firestore writeBatch to create a new document in the orders collection for each vendor.
    After the database call succeeds, clearCart() is called to empty my cart, and navigate('/orders') takes me to Order page. 
    I never call setOrders myself because this is not local state anymore, the useMyOrders hook uses onSnapshot to automatically 
    updates the UI the moment the new order is saved to Firestore.


2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of
    storing only IDs?

    orders is a top-level collection because orders belong to both a student and a vendor. If I put it inside the users collection, the vendor would not 
    easily be able to query all their past orders accross different shops. By copying the vendorName, item's name and price directly into the order document,
    I am creating a snapshot of past orders. 

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
    
    My personal feature is sorting the menu by price and popularity. The data is stored in the vendors/{vendorId}/menu/{itemId} subcollection. The fields I use
    are price ( a number) and popularity ( a number). The specific line of code that reads this data is in MenuList.jsx file:
    sorted.sort((a, b) => (b.popularity || 0) - (a.popularity || 0)).

# Week 7 reflection
1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which
    condition stops everyone else.

    match /menu/{itemId} {
        allow read: if true;
        allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
        }
    
    allow read: if true ->means anyone even who is not logged in, can view the menu items on the home page and vendor page
    allow wirte: if isAdmin() .... -> menas only two types of people can cretae, update or delete a menu item. The first condition allows Admin to edit any item
                 second condition checks if the user is signed in and if their user id matched the ownerUid of the vendor shop 

    This prevents from student edit the item.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

    Users : Admin can read/ delete anyone. Users can only create a profile with role 'student'
    Vendors: anyone can read a shop. Only the owner cn edit their shop details. Only admin can approve a shop
    Menu: anyone can read the mnu. Only the shop owner / admin can write items
    Orders: students, related vendor and admin can read the order. A student can create an order and cancel it whie i is 'Received'. A vendor can only uppdate the status field.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

    Because react code runs in user's browser. A smart can open developer tools, bypass the hidden buttons and manually run the update function. The only thing thaat actually
    stops then is Firebase Security Rules. The rules run on Google's servers, so when the hacker sends a fake update request, the server checks the rules and denies the request.

# Week 8 reflection
1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

    Test 1: Sort by price ascending

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

    1. npm run build 
    2. firebase deploy --only hosting
    live url : https://campuseats-2413042.web.app/

    when i clicked a link to another page like /orders and then refreshed the browser, I got a 404 error. I fixed by I made sure my firebase.json file had a rewrites rule that sends all URLs to /index.html. This tells firebase to let react router handle the routing

3.  One decision from Weeks 5–8 you would make differently now, and why.

    One decision i would change is how i handled the menu sorting. In week 5, I put the sorting logic directly inside MenuList.jsx. In week 8, i had to move it all 
    out into a seperate features.js file to test it. If i had seperate from the beginning, the testing week would have been much easier.