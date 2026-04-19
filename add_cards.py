import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the location after Dragon Ball card
target_text = 'Goku and his friends fight evil villains to protect Earth.</p>\n                    </div>\n                </div>'

# Create new cards HTML
new_cards = '''
                
                <div class="project-card" data-category="new" data-genres="kamenrider">
                    <div class="card-image">
                        <img src="https://th.bing.com/th/id/OIP.K3V4Yz7X9qL2w8hQc5W7wHaLk?w=208&amp;h=310&amp;c=7&amp;r=0&amp;o=7&amp;dpr=1.3&amp;pid=1.7" alt="Kamen Rider">
                        <div class="overlay">
                            <a href="#" class="view-btn">
                                <i class="fas fa-book-open"></i> See Preview
                            </a>
                        </div>
                    </div>
                    <div class="card-content">
                        <h3>Kamen Rider Geats</h3>
                        <p class="genre-tag">Action • Kamen Rider</p>
                        <p>The latest Kamen Rider series featuring a game-themed hero fighting mysterious monsters.</p>
                    </div>
                </div>

                <div class="project-card" data-category="new" data-genres="supersentai">
                    <div class="card-image">
                        <img src="https://th.bing.com/th/id/OIP.T8Q2Y4X7qP3w9hRd6Z8yQHaLk?w=208&amp;h=310&amp;c=7&amp;r=0&amp;o=7&amp;dpr=1.3&amp;pid=1.7" alt="Super Sentai">
                        <div class="overlay">
                            <a href="#" class="view-btn">
                                <i class="fas fa-book-open"></i> See Preview
                            </a>
                        </div>
                    </div>
                    <div class="card-content">
                        <h3>Ohsama Sentai King-Ohger</h3>
                        <p class="genre-tag">Action • Super Sentai</p>
                        <p>The newest Super Sentai series featuring kings from different kingdoms.</p>
                    </div>
                </div>'''

# Replace the target text with target text + new cards
new_content = content.replace(target_text, target_text + new_cards)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_content)

print('Successfully added new tokusatsu cards')
