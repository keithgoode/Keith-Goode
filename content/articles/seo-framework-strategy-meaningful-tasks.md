---
title: "Search Experience Framework: From SEO Strategy to Meaningful Tasks"
topic: "SEO Strategy"
disciplines: ["SEO Strategy", "Agile Marketing", "Technical SEO"]
summary: "Use the Three C’s of SEO to organize audit findings, weigh effort against impact, and turn search strategy into user stories your team can tackle in a sprint."
publishedDate: 2019-03-21
updatedDate: 2026-12-20
video:
  url: "https://youtu.be/kQb4xpYhxlg"
  title: "SEO Prioritization Framework and Sizing"
  description: "This video illustrates how to take audit results for SEO/AIO/GEO, categorize each item according to the Three C's of SEO, group together similar stories into epics, size each item, and plot them on the Level of Effort/Level of Impact matrix."
  uploadDate: "2026-12-21T07:44:04-08:00"
  duration: "PT0M50S"
  caption: "SEO Prioritization Framework and Sizing (0:50) — categorizing audit items into the Three C's, grouping epics, sizing stories, and plotting effort vs. impact."
featured: true
draft: false
---

For years, I’ve talked about the importance of looking at your search engine optimization efforts through the lens of a framework. Having a framework makes it easier to prioritize problems and solutions, to understand their impact, and to begin to estimate their financial impact. But knowing how to bridge your infinite list of to-do items with a framework might seem a bit daunting, so I wanted to take a few moments to talk about how you can do that.

## The Three C’s of SEO

If you’ve seen me present at a [conference](/about/speaking-and-education/) or in a class setting, you’ve seen this pyramid framework before. I’m nothing if not consistent about this.

At IBM, we called this Search Experience Framework the **Three C’s of SEO**. They are Crawlability, Content, and Credibility.

![The Three C's of SEO pyramid framework: Crawlability (Technical Architecture) at the base, Content (Relevance & Value) in the middle, and Credibility (Authority & Trust) at the apex.](/images/articles/three-cs-overview-pyramid.jpg)

### Crawlability

The Three C’s of SEO framework rests on a foundation of Crawlability. I use that term to encompass discoverability, crawlability, and indexability. Can a search engine find your page? Can it crawl it? Can it index the content you’ve put on it?

![Crawlability forms the technical foundation for Content and Credibility.](/images/articles/three-cs-crawlability.jpg)

This is the technical foundation that ensures that your site is accessible, responsive, fast loading, and nimble in the face of emerging technologies.

Let’s say you’ve gone to the trouble of answering a prospective buyer’s question on your site. You can see the answer in your browser. Can you see it when you view the source of the page?

If the answer is no, what has to happen before that content shows up? [Googlebot can render JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), but I wouldn’t assume that [every crawler used in AI search](https://vercel.com/blog/the-rise-of-the-ai-crawler) will do the same. If the crawler retrieving a page for a large language model (LLM) gets an empty shell, what good is all that wonderful copy you wrote? This is one reason I like to see the primary content and links in the HTML the server delivers, whether the page was generated ahead of time or rendered on the server when it was requested.

### Content

The middle tier, Content, deals with how relevant the material on your site is to the searches being performed by the people in your buyer’s journey. While text has been the primary format for content related to SEO, this also includes effectively marked-up video, audio, interactive graphics, etc.

![The middle tier, Content, addresses quality, relevance, and semantic depth.](/images/articles/three-cs-content.jpg)

The point of this tier is that you should be creating superior content that meets your users’ needs better than your competitors do. However, the efficacy of your content is dependent on that technical foundation. Great content on a bad technical foundation can fail just as badly as bad content on a good foundation.

### Credibility

The top tier of the Three C’s of SEO framework is Credibility. Who’s telling me this? What experience or expertise do they have on the subject? And who else, besides the folks who wrote the copy, thinks they know what they’re talking about?

![Credibility tops the pyramid and reflects authority, trust, and reputation.](/images/articles/three-cs-credibility.jpg)

One indication of that credibility is who’s linking to your site and why. In a broader sense, however, this can be affected by brand sentiment, product sentiment, social sharing, mentions and co-citations, the user community built around your product or service, your outreach efforts, and so much more.

It’s going beyond just the messaging on your site and getting into the ecosystems in which your potential buyers dwell.

As I mentioned in my quote to [Search Engine Journal](https://bigbobchang.com/wp-content/uploads/2019/03/47-experts-on-the-2019-seo-trends-that-really-matter.pdf#page=68), “The entire search experience is our domain of expertise and control….”

We shouldn’t just be concerned with inbound linking, getting our on-page messaging right, or fixing technical issues. Our concern should extend to those other channels that drive awareness of our products, services, and brand, including social media (both paid and organic), paid search and display advertising, industry and global news, and other social forums (Q&A sites, Glassdoor, etc.). Even when they don’t directly affect rankings, they have an additive effect on the overall digital experience for users.

What about AI search? My friend [Gary Illyes of Google](https://www.seroundtable.com/google-ai-overviews-normal-seo-39817.html) has said that the same SEO practices apply to Google’s AI Overviews. [Danny Sullivan](https://www.gsqi.com/marketing-blog/straight-from-the-ai-source-is-aeo-geo-different-than-seo/) put it this way at WordCamp, “Good SEO is good GEO, or AEO, AI SEO, LLM SEO, or LMNOPEO.”

If a prospective buyer asks an AI assistant how your product stacks up against a competitor’s, how much of that answer do you suppose will come from your product page? What are your customers saying about you in all those other places I just mentioned?

Having a solid framework like the Three C’s of SEO pyramid helps you understand what you can and should control, while recognizing that Credibility rests atop and is dependent upon all of those efforts.

How, then, can you translate this massive framework into actionable items that you can insert into a strategy or into an Agile sprint?

## Breaking Down the Framework into Actionable Items

Far too often, by the time an SEO is contacted to help with a site’s ranking and traffic issues, the damage is done. An audit will reveal a multitude of problems, from broken pages to irrelevant content, from incorrect canonical tags to pages with missing titles. But all too often, we SEOs will deliver the audit results as a list of problems, and it will all blur into a jumbled mess for the product manager or the site owner.

Without context, all problems look the same. Imagine putting every problem discovered during an audit on a sticky note, every one the same size and the same color.

![An unprioritized backlog grid of uniform user stories without framework grouping or effort-impact context.](/images/articles/unprioritized-backlog-grid.jpg)

How would you prioritize this? Which items would you work on first? Would you just go one by one? Which items have a dependency on other items? How would you predict and then measure the impact of fixing any of these issues?

It is incumbent upon SEOs to present audit findings either as a prioritized list or within a framework. Otherwise, as is in our nature, people will gravitate to the easiest items to fix and delay the most difficult items until later.

Within the Three C’s of SEO framework, you can also begin to see which teams within the organization will be needed in order to fix the problems. Designers, developers, and systems administrators may need to deal with Crawlability issues. Content strategists, writers, producers, and subject matter experts (SMEs) will work on Content. PR, social media, and brand teams can help address Credibility.

![The audit findings are grouped into Crawlability, Content, and Credibility so each team can see where it can help.](/images/articles/mapping-framework-to-stories.jpg)

Once you’ve determined which team best fits each of the items on the list, it’s time to start establishing blocks of related and interconnected issues. In Agile terminology, these larger groups of related user stories are called *epics*. Once these epics are organized, you can begin determining the size of each of the user stories within.

![Related technical stories grouped into two epics, Page Load Time and Crawl Errors.](/images/articles/framework-tiers-to-epics.jpg)

In the example above, we can break down the Crawlability items into specific blocks, and perhaps the two highest-priority blocks are Page Load Time and Crawl Errors. So the epic for Crawl Errors might state, “As a site owner, I want to have all of the crawl errors on my site fixed or mitigated.”

But because of the size of this undertaking, it might take several releases to get there. Perhaps one of the user stories would read, “As a site visitor, I want to be able to follow the links in the main navigation without landing on an error page.”

And this story can be further broken down into tasks. Identify the broken links in the navigation, determine where they should point, update the template, and crawl the site again to verify the fix.

![A group of stories selected for a release, with one story broken down into five sprint tasks.](/images/articles/epics-releases-sprints.jpg)

### Which Stories Would You Work On First?

Let’s say your audit turns up 10,000 broken internal links. How long is it going to take your developers to fix 10,000 links?

What if it’s one broken link in the main navigation on 10,000 pages?

This is where I like to map each story’s **level of effort (LOE)** against its anticipated **level of impact (LOI)**. If that link is the only way a prospective buyer can get to your most popular product from the main navigation, and you can fix it in one template, you’ve probably got yourself a quick win.

![Stories from all three tiers plotted by effort and impact. Quick wins appear at the upper left and major projects at the upper right.](/images/articles/mapping-stories-to-loe-loi.jpg)

Once you’ve fixed it, by all means, rerun the crawl. But how many people are now getting to that product page from the main navigation? And how many of them are buying the product?

Sizing each of these stories and determining which tasks need to be broken down further or assigned to more than one team member is a process that’s as unique as your team and its members. As I mentioned in my [previous post on sprint sizing](/articles/pubcon-florida-follow-up-sprint-sizing/), what one person might accomplish in a single sprint might take another team member two sprints. A lot depends on where they are in their own career and how much bandwidth they have.

The entire point of sizing is to be able to get a line of sight on a solution and to accomplish your goals without burning out your team members. The additional benefit of using Agile methodology is that you can develop the habit of iterating toward perfection without demanding perfect results every time.

<figure class="yt-embed" data-yt-id="kQb4xpYhxlg" data-yt-title="SEO Prioritization Framework and Sizing">
  <a href="https://www.youtube.com/watch?v=kQb4xpYhxlg" rel="noopener noreferrer">Watch: SEO Prioritization Framework and Sizing on YouTube</a>
  <figcaption>SEO Prioritization Framework and Sizing (0:50) — categorizing audit items into the Three C’s, grouping epics, sizing stories, and plotting effort vs. impact.</figcaption>
</figure>

## Summary

In business, what’s better than success? **Replicable and Repeatable Success.** And you get that kind of success by establishing a framework and a system by which to execute within that framework.

Hopefully, I’ve helped you to see how to view your site’s issues through the lens of a framework and then to understand how to break everything down into manageable pieces.

I’d like to chat with you and see how you manage your digital marketing efforts. If you see me at a [conference](/about/speaking-and-education/), come up and say “Hi!”
