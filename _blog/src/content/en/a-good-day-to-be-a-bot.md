---
title: "A Good Day to Be a Bot"
seoTitle: "A Good Day to Be a Bot · AI agents and online shopping"
seoDescription: "How online shopping changes when AI agents compare travel deals, buy concert tickets and make millions of availability checks on our behalf."
subtitle: "How the growing use of autonomous agents could change the architecture of the internet and the business models we’ve built on it."
description: "A CAPTCHA could cost a travel agency a booking. A ticketing site could receive 1.7 billion availability checks without selling a single extra ticket."
published: "2026-12-20"
date: "2026-09-29"
category: "Artificial intelligence"
cover: "/a-good-day-to-be-a-bot.webp"
---

> **A note on the use of AI:** I used AI to review and improve the writing and structure of this article. I don’t write articles very often, and AI helps me organise my thoughts and make them easier to read, sparing readers my usual tendency to ramble from one disconnected idea to the next. I’ve personally reviewed the final text, and all the ideas, lines of reasoning and hypotheses presented here are my own.

Over the past few years, many companies offering services online have devoted considerable resources to keeping bots off their websites.

We’ve developed automated behaviour detection systems, IP reputation services, CAPTCHAs, techniques for analysing user behaviour and all manner of tools to determine whether there’s a human being at the other end of an HTTP request.

I think that over the next few years, many of these same companies will find themselves having to devote just as many resources to making it easier for bots to access their websites.

As autonomous agents become more widely used, applications acting on our behalf will account for a growing share of our activity online. These agents will look up information, compare products, check availability, make reservations and eventually carry out financial transactions with varying degrees of autonomy.

Companies will therefore have to adapt their services so that agents can interact with them as efficiently as possible.

In other words, the more *agent-friendly* the internet has to become, the more *bot-friendly* it will have to be as a consequence.

## The user experience of a bot

Suppose I want to spend four days in Berlin. I ask my personal agent to find me flights and accommodation for specific dates, with a total budget of €1,500. I’d like a reasonably central hotel with a guest rating of at least 8.5.

Doing this manually might involve checking a flight comparison site, a couple of hotel booking platforms and, depending on the results, the airlines’ and hotels’ own websites.

My agent could run all these searches concurrently, check considerably more suppliers and even evaluate combinations I’d have ruled out because of the time it would take me to work through them.

Suppose two travel agencies offer exactly the same package at roughly the same price.

The first has a website where my agent can easily check availability, get the final price, interpret the cancellation terms and make a booking.

The second requires it to solve a CAPTCHA, log in, navigate several forms and pass another bot detection check at checkout.

If my agent has a limited amount of time to complete the search and each interaction comes at a cost, it’ll probably book with the first agency.

Of course, if the second agency offers the same trip for €500 less, it may well be worth spending the extra resources to complete the transaction. Provided my agent managed to get hold of that information in the first place.

A company could have the best product on the market at the best price and still be left out of the purchasing decision because of how difficult it is to find out what it offers.

For years, we’ve optimised websites to reduce load times, simplify checkout and minimise the number of interactions it takes to complete a transaction. We’ve had entire teams studying where our users abandon a purchase and what we can change to improve conversion rates.

I think we’ll end up doing exactly the same thing for agents.

## A second interface for the internet

From a technical perspective, having one application interpret a graphical interface designed for a human being so that it can communicate with another application is fairly inefficient.

In the previous example, the travel agency probably has several services for checking flight availability, calculating fares, managing bookings and processing payments.

Its frontend consumes those services and turns the information it receives into a visual representation that allows us to interpret the results and make a decision.

When an agent uses a browser to perform the same task, we’re spending computing resources on turning structured data into a visual representation so that another application can then spend computing resources interpreting that representation to recover the original data.

We’ve had a considerably more efficient way of solving this problem for decades in the form of APIs.

What’s unusual about this scenario is that we’ve traditionally built APIs for applications that have already been integrated with our services. We know the API contracts, the authentication mechanisms and, in many cases, even the companies that will use them.

If millions of autonomous agents are going to discover and interact with services they’ve never encountered before, we’ll need standard ways of identifying which operations an application supports, what information it needs to perform them, which permissions it requires and what happens as a result of each operation.

Several initiatives are already moving in this direction. The [*Universal Commerce Protocol* (UCP)](https://developers.google.com/universal-commerce-protocol), developed by Google with a number of companies in the industry, is an open standard that helps platforms, agents and retailers interact throughout the purchasing process.

In October 2026, Google launched [Universal Cart](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/) in the US. It lets shoppers add products from different retailers to a single basket, track price changes and complete certain purchases using UCP. In December, Google announced that it was [extending the same checkout mechanism to YouTube ads](https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/).

One way the internet could evolve is for a large proportion of online services to offer two interfaces. A graphical interface for humans and a considerably more efficient one for agents.

The two would share much of the underlying business logic and could eventually become equally important commercially.

## The problem of scale

Another consequence of the growing use of autonomous agents is the potential increase in the volume of traffic applications will have to handle.

Suppose I want to buy two tickets for a concert and by the time I get to the website, it’s sold out.

Over the following days I might check occasionally to see whether anyone has returned their tickets or more seats have been released. Depending on how keen I am to go, I’ll probably forget about it after a few days.

If I have a personal agent, I can ask it to monitor availability until the day of the concert and automatically buy two tickets if the price drops below €120 each.

The effort involved in making that request is much the same for me whether the concert is tomorrow or six months away.

The problem is that another 20,000 people have probably had exactly the same idea.

If each of those agents checks availability every 30 seconds, we’re looking at roughly 667 requests per second, 57.6 million requests a day and more than 1.7 billion requests a month. All to check availability for a single concert that’s been sold out for a month and may have generated precisely zero additional sales over that entire period.

We’re also assuming that a single request is enough to check availability. If those agents have to navigate a conventional web application, the number of requests needed to retrieve that information could be considerably higher.

From a strictly technical perspective, handling 667 requests per second is well within the capabilities of many of today’s architectures. Particularly if we can cache the response.

The scale of the problem changes once we extrapolate that behaviour to the rest of our economic activity online.

One person could have an agent tracking airfares for their next holiday, another looking for a home that meets certain criteria, a third waiting for a deal on a graphics card and a fourth checking for a table at a restaurant.

They could keep all those searches running for months, even after they’d lost some of their initial interest in them.

The amount of time a person can spend browsing the internet currently places a natural limit on the demand they can generate for computing resources. Delegating these tasks to autonomous agents considerably relaxes that constraint.

## From checking availability to expressing intent

The architecture we’ve used in the previous example is clearly fairly inefficient.

If 20,000 agents want to know when availability changes for the same concert, it seems reasonable for the platform to let them register their interest and notify them whenever something changes.

We could take this a little further and let each agent specify the conditions under which it would make a purchase.

In our example, we’d be looking for two adjacent seats in particular sections of the venue, at a maximum of €120 each, up to a given date.

The platform would have all the information it needed to evaluate the request whenever someone returned a ticket. It could then allocate the tickets directly according to whatever criteria it considered appropriate.

From an architectural perspective, we’d be replacing much of the *polling* with a system based on subscriptions and events.

From a commercial perspective, we’d be giving the company extraordinarily valuable information about potential demand.

The concert promoter could find out how many people still wanted to attend, how much they were willing to pay, which seats they preferred and how long they remained interested. The promoter could use that information to assess whether it made sense to put on a second show, increase capacity or change the pricing strategy.

## A complicated relationship with bots

Going back to the ticket example, there’s a considerable difference between an agent trying to buy two tickets on behalf of someone who wants to go to a concert and an organisation using thousands of agents to buy up the available tickets and resell them.

From the perspective of the infrastructure receiving the requests, the two can behave almost identically.

This is going to complicate many of the safeguards we use today.

One of the purposes of a CAPTCHA is to establish whether a human is interacting with an application. In the scenario we’re considering, we already know the answer and we still want the transaction to go ahead.

We’ll need to identify the agent, establish who it’s acting for, which operations it’s authorised to perform and what limits apply to each of them.

Cloudflare, for example, already supports mechanisms such as [*Web Bot Auth*](https://blog.cloudflare.com/signed-agents/), which use cryptographic signatures to verify the identity of certain bots and agents accessing an application.

Identifying the agent solves part of the problem. Authorising the operations it can perform on a user’s behalf introduces a whole series of additional considerations.

We might authorise an agent to check a bank balance, make a purchase under €100 or book a hotel with free cancellation. Each of those permissions has different implications, and we should be able to restrict, audit and revoke each one independently.

Similar considerations apply to *rate limiting*. If a provider runs personal agents for several million users on shared infrastructure, limiting requests by IP address could have some fairly unpleasant commercial consequences.

## The value of controlling the purchasing decision

When we visit an online shop to buy a product, the retailer has plenty of ways to influence our decision. It can highlight particular items, show us related products, offer discounts, change the order of the results or try to persuade us to buy something we originally had no intention of buying.

If we delegate the purchase to an agent that knows our preferences, has a budget and has been given fairly precise instructions, the retailer’s ability to influence our behaviour will depend largely on how that agent is designed.

This has interesting implications for advertising, price comparison sites, marketplaces and search engine optimisation.

For years, companies have invested in SEO to get their products near the top of the search results. As agents take on more of the shopping, businesses will also have to consider whether their products make it into the set of alternatives an agent decides to evaluate and under what circumstances it ends up recommending or buying them.

In April 2025, Amazon introduced [*Buy for Me*](https://www.aboutamazon.com/news/retail/amazon-shopping-app-buy-for-me-brands), a feature that lets customers use an agent to purchase selected products on their behalf from other brands’ websites.

Amazon’s position in this transaction is particularly significant. It can be involved in both the discovery and the purchase of a product it doesn’t even sell directly in its own store.

If a personal agent eventually handles a significant share of our purchases, it’ll know our preferences, what we can afford, our recurring needs, the products we already own and probably a good deal about what we intend to buy in the future.

The company that controls that agent could end up in a particularly advantageous position as an intermediary between retailers and customers.

And depending on its business model, its interests may coincide with ours to varying degrees.

## Conclusion

How much of our online activity we eventually delegate to autonomous agents will depend on factors such as how much trust we’re willing to place in them, the cost of running those tasks and how well companies can adapt their services to this way of shopping.

In any case, after spending so many years devoting resources to keeping bots from buying concert tickets, there’s a good chance we’ll end up devoting resources to making sure they can.

## References

- Google. [Universal Commerce Protocol](https://developers.google.com/universal-commerce-protocol).
- Google. [Google’s new Universal Cart launches today in the U.S.](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/), 15 October 2026.
- Google. [Bringing UCP direct checkout to YouTube Ads and beyond](https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/), 10 December 2026.
- Cloudflare. [The age of agents: cryptographically recognizing agent traffic](https://blog.cloudflare.com/signed-agents/).
- Amazon. [Amazon’s new ‘Buy for Me’ feature helps customers find and buy products from other brands’ sites](https://www.aboutamazon.com/news/retail/amazon-shopping-app-buy-for-me-brands), 3 April 2025.
