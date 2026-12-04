with open('src/App.jsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# The Janša article ends at line 3277 (0-indexed: 3276) - that's the }, before the next article
# The next article starts at line 3280 (0-indexed: 3279)
end_idx = 3276

print(f'Janša article spans lines 3206 to 3277 (1-indexed)')
print(f'That is 0-indexed: 3205 to {end_idx}')

# Let's verify the boundary
print('Line at end_idx:', repr(lines[end_idx][:100]))
print('Line after end:', repr(lines[end_idx+1][:100]))
print('Line after that:', repr(lines[end_idx+2][:100]))

# Now we need to replace lines 3205..end_idx with the fixed article
new_article = '''  {
    "id": "jansa-na-newsmaxu-slovenija-in-zda-imata-poseben-odnos-razkril-tudi-kaj-mu-je-obljubil-tru-a1bdde5d",
    "title": "Janša na Newsmaxu: \\"Slovenija in ZDA imata poseben odnos\\" – razkril tudi, kaj mu je obljubil Trump!" - e-Maribor",
    "excerpt": "Aktualno: pregled preverljivih informacij iz današnjih virov, z osrednjo zgodbo »Janša na Newsmaxu: \\"Slovenija in ZDA imata poseben odnos\\" – razkril tudi, kaj mu je obljubil Trump!\" - e-Maribor«.»,"
    "seoDescription": "Aktualno: pregled preverljivih informacij iz današnjih virov, z osrednjo zgodbo »Janša na Newsmaxu: \\"Slovenija in ZDA imata poseben odnos\\" – razkril tudi, kaj mu je obljubil Trump!\"",
    "content": "**Aktualno, 29. 9. 2026.** Janša na Newsmaxu: \\"Slovenija in ZDA imata poseben odnos\\" – razkril tudi, kaj mu je obljubil Trump!" e-Maribor\\n\\nSpodaj so zbrane le informacije, ki jih je mogoče neposredno povezati z objavljenimi viri. Kjer vir ne ponuja dovolj podrobnosti, besedilo ne zapolnjuje vrzeli z ugibanjem.\\n\\nVir: e-Maribor. Objavljeno: Thu, 24 Sep 2026 06:30:47 GMT. [Odpri izvirni vir](https://news.google.com/rss/articles/CBMitAFBVV95cUxQQm9DbWV3RVIzVjlxOEllVjlQZmwzLTJhbF9PS1ZtNmo5WERXdGtnTTZWYnpkMHMyUGpsMUVkQkQyeVVwWm54Q0kzVThxazd5SFNINXA3dUViYzk0d3d4Z3dhbEdia2tiWFVCRTM5bGQwaXJxVm12VkpFUHo1bmFSTUJIaEVMbUJxbUdpVWJEZ256RXVGYlNtcWp4cHhTVGp3UWxyYzh3TWpjaUxEM0xNR0x6Z3I?oc=5)\\n\\n## Kaj spremljati naprej\\n\\nZgodbe se lahko po prvi objavi še dopolnijo z novimi podatki, popravki ali odzivi. Za spremembe, ki še niso zajete v teh virih, je smiselno preveriti neposredne povezave in poznejše objave istih uredništev.",
    "category": "Aktualno",
    "author": "Blog Lab Publisher",
    "status": "published",
    "heroImage": null,
    "video": null,
    "gallery": [],
    "sources": [
      {
        "label": "e-Maribor — Janša na Newsmaxu: \\"Slovenija in ZDA imata poseben odnos\\" – razkril tudi, kaj mu je obljubil Trump!"",
        "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQQm9DbWV3RVIzVjlxOEllVjlQZmwzLTJhbF9PS1ZtNmo5WERXdGtnTTZWYnpkMHMyUGpsMUVkQkQyeVVwWm54Q0kzVThxazd5SFNINXA3dUViYzk0d3d4Z3dhbEdia2tiWFVCRTM5bGQwaXJxVm12VkpFUHo1bmFSTUJIaEVMbUJxbUdpVWJEZ256RXVGYlNtcWp4cHhTVGp3UWxyYzh3TWpjaUxEM0xNR0x6Z3I?oc=5"
      }
    ],
    "createdAt": "2026-09-29T08:24:19+02:00",
    "updatedAt": "2026-09-29T08:24:19+02:00"
  },'''

# Replace lines 3205..end_idx with new_article
# Keep lines 0..3204, add new_article, then lines end_idx+1 onwards
new_lines = lines[:3205] + [new_article + '\n'] + lines[end_idx+1:]

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print(f'Done. New line count: {len(new_lines)}')