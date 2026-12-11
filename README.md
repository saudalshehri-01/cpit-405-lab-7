# Lab 7 · Asynchronous JavaScript

[Open the GitHub Pages site](https://saudalshehri-01.github.io/cpit-405-lab-7/). Enter the Access Key from your [Unsplash developer application](https://unsplash.com/developers) and a search term. Choose each of the three request methods to see it return photos. The key stays in the input until the page is closed or reloaded.

## Postman

Import `unsplash.postman_collection.json`. Set the collection variable `unsplash_access_key` to your Access Key in Postman and send **Search photos**. The `query` variable defaults to `mountains`. The saved tests check for HTTP 200 and a results array.
