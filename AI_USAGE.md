# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

- Tool(s): 
Deepseek

## Week 1
- None

## Week 2
- Tool(s): 
Deepseek

- What I asked for: 
    why I can't see the number at the  badge

- What I kept, changed or rejected, and why: 
    i changed the colour of the badge to red in index.css to make the number in cart visible

- One thing the AI got wrong and how I fixed it: 
    nothing is wrong.

## Week 3
- What I asked for:
    1. why my price does not add up

- What I kept, changed or rejected, and why:
    1. i need to add this line in my CartPage.jsx : const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

- One thing the AI got wrong and how I fixed it:

## Week 4
- What I asked for:
    1. Why page is blank

- What I kept, changed or rejected, and why:
    1. I changed the (') to (`)


- One thing the AI got wrong and how I fixed it:
    1.  AI assume that the number badge does not appeared because of CSS bug. Actually its an error in the Header.jsx. 
        I fixed it by add "{count}" in the <span> tag.

## Week 5
- What I asked for:
    1. Fixing routing error like RoleRoute is not defined.

- What I kept, changed or rejected, and why:
    1. I modified my existing ProtectedRoute component to aaccept aroles prop. This kept my codebase cleaner and avoided repeating the same routing logic.


- One thing the AI got wrong and how I fixed it:
    1.  AI used firebaseUser.isAnonymous instead of firebaseUser.uid as the document ID for the firestore query

## Week 6
-None

## Week 7
- What I asked for:
    1. Fixing routing error like RoleRoute is not defined.

- What I kept, changed or rejected, and why:
    1. I modified my existing ProtectedRoute component to aaccept aroles prop. This kept my codebase cleaner and avoided repeating the same routing logic.


- One thing the AI got wrong and how I fixed it:
    1.  AI used firebaseUser.isAnonymous instead of firebaseUser.uid as the document ID for the firestore query

