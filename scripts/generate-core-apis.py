import os

types = ['board-member', 'event', 'partner', 'page', 'contact-submission']
base_dir = '/home/dev/twig/backend/src/api'

for t in types:
    for folder in ['controllers', 'routes', 'services']:
        os.makedirs(f'{base_dir}/{t}/{folder}', exist_ok=True)
    
    with open(f'{base_dir}/{t}/controllers/{t}.js', 'w') as f:
        f.write(f"'use strict';\n\nconst {{ createCoreController }} = require('@strapi/strapi').factories;\nmodule.exports = createCoreController('api::{t}.{t}');\n")
        
    with open(f'{base_dir}/{t}/routes/{t}.js', 'w') as f:
        f.write(f"'use strict';\n\nconst {{ createCoreRouter }} = require('@strapi/strapi').factories;\nmodule.exports = createCoreRouter('api::{t}.{t}');\n")
        
    with open(f'{base_dir}/{t}/services/{t}.js', 'w') as f:
        f.write(f"'use strict';\n\nconst {{ createCoreService }} = require('@strapi/strapi').factories;\nmodule.exports = createCoreService('api::{t}.{t}');\n")

print("Generated core files successfully.")
