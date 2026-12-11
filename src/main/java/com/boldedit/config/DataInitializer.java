package com.boldedit.config;

import com.boldedit.entity.Brand;
import com.boldedit.entity.PortfolioProject;
import com.boldedit.entity.ServiceItem;
import com.boldedit.repository.BrandRepository;
import com.boldedit.repository.PortfolioProjectRepository;
import com.boldedit.repository.ServiceItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final BrandRepository brandRepository;
    private final ServiceItemRepository serviceItemRepository;
    private final PortfolioProjectRepository portfolioProjectRepository;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        portfolioProjectRepository.deleteAll();
        serviceItemRepository.deleteAll();
        brandRepository.deleteAll();

        seedBrands();
        seedServices();
        seedProjects();
    }

    private void seedBrands() {
        Brand plus33Paris = new Brand();
        plus33Paris.setName("Plus33");
        plus33Paris.setSlug("plus33-paris");
        plus33Paris.setIndustry("Artisanal Coffee");
        plus33Paris.setDescription("Plus33 represents the heritage of Parisian café culture. Premium specialty beans meet modern architectural design in this immersive visual identity.");
        plus33Paris.setPhilosophy("Artisanal Parisian coffee. Curating premium blends and a minimalist aesthetic framing the spirit of Paris.");
        plus33Paris.setMainImageUrl("/images/plus33-cover.jpeg");
        plus33Paris.setMetaTitle("Plus33 — Premium Parisian Coffee Brand | Bold Edit LLP");
        plus33Paris.setMetaDescription("Discover the artisanal coffee heritage and minimalist Parisian design of Plus33.");
        brandRepository.save(plus33Paris);

        Brand aarwins = new Brand();
        aarwins.setName("AARWINS");
        aarwins.setSlug("aarwins");
        aarwins.setIndustry("Beverage Branding");
        aarwins.setDescription("AARWINS is a premium tropical beverage brand built around the concept of transforming natural coconut hydration into an immersive lifestyle experience.");
        aarwins.setPhilosophy("Pure coconut energy. Transforming natural hydration into a cinematic lifestyle and e-commerce experience.");
        aarwins.setMainImageUrl("/images/Aarwins.png");
        aarwins.setMetaTitle("AARWINS — Premium Tropical Beverage | Bold Edit LLP");
        aarwins.setMetaDescription("Discover how AARWINS blends storytelling, character design, and e-commerce into a unified digital ecosystem.");
        brandRepository.save(aarwins);

        Brand theoryOfBloom = new Brand();
        theoryOfBloom.setName("Theory of Bloom");
        theoryOfBloom.setSlug("theory-of-bloom");
        theoryOfBloom.setIndustry("Botanical Tea");
        theoryOfBloom.setDescription("Theory of Bloom crafts luxury organic teas. Our creative direction focused on sensory botanical storytelling and the elegant art of tea ritual.");
        theoryOfBloom.setPhilosophy("Where nature becomes ritual. Artisanal loose-leaf teas and premium botanical blends defining modern wellness.");
        theoryOfBloom.setMainImageUrl("/images/TOB.png");
        theoryOfBloom.setMetaTitle("Theory of Bloom — Luxury Botanical Tea | Bold Edit LLP");
        theoryOfBloom.setMetaDescription("A sensory journey into wellness, premium botanical teas, and modern ritual with Theory of Bloom.");
        brandRepository.save(theoryOfBloom);

        Brand trulyBare = new Brand();
        trulyBare.setName("Truly Bare");
        trulyBare.setSlug("truly-bare");
        trulyBare.setIndustry("Skincare Luxury");
        trulyBare.setDescription("Truly Bare is a premium skincare brand focused on clean beauty and elevated self-care rituals. We captured their essence through soft beauty editorial and a calm cinematic atmosphere.");
        trulyBare.setPhilosophy("Clean beauty, elevated. A celebration of natural radiance through ivory tones and minimalist luxury.");
        trulyBare.setMainImageUrl("/images/Truly Bare cover.png");
        trulyBare.setMetaTitle("Truly Bare — Luxury Skincare Identity | Bold Edit LLP");
        trulyBare.setMetaDescription("Explore the cinematic skincare identity of Truly Bare, crafted by Bold Edit LLP.");
        brandRepository.save(trulyBare);
    }

    private void seedServices() {
        List<ServiceItem> services = List.of(
            createService("Web & App Development", "development", "We build premium bespoke websites and mobile applications for local and foreign clients, combining high-end design with robust digital architecture.", "01", "/images/WebandApp.png"),
            createService("Performance Marketing", "marketing", "Data-driven growth strategies for luxury brands seeking high-end conversion and elite positioning.", "02", "/images/performence.png"),
            createService("Social Media Management", "social", "A curated digital presence that transforms followers into brand advocates through premium editorial content.", "03", "/images/Socialmedia.png"),
            createService("SEO", "seo", "Strategic visibility for luxury entities. Be seen where it matters, when it matters.", "04", "/images/SEO.png"),
            createService("Architecture Shoots", "architecture", "Framing space with cinematic precision to highlight structural soul and design intent.", "05", "/images/portfolio-archive.jpg"),
            createService("Jewellery Shoots", "jewellery", "Capturing the soul of precious artifacts through macro-cinematography and luxury lighting.", "06", "/images/JPP06459-Edit.jpg"),
            createService("Interior Shoots", "interior", "Translating atmosphere into imagery, capturing the emotional resonance of premium living spaces.", "07", "/images/philosophy-creative.jpg"),
            createService("Advertisement Films", "films", "High-fashion cinematic productions that move the needle and influence culture.", "08", "/images/shoot.jpeg")
        );
        serviceItemRepository.saveAll(services);
    }

    private ServiceItem createService(String title, String slug, String desc, String order, String img) {
        ServiceItem item = new ServiceItem();
        item.setTitle(title);
        item.setSlug(slug);
        item.setDescription(desc);
        item.setDisplayOrder(Integer.parseInt(order));
        item.setImageUrl(img);
        return item;
    }

    private void seedProjects() {
        // We link projects to brands if possible, or leave null for general portfolio
        Brand tb = brandRepository.findBySlug("truly-bare").orElse(null);
        Brand tob = brandRepository.findBySlug("theory-of-bloom").orElse(null);
        Brand p33 = brandRepository.findBySlug("plus33-paris").orElse(null);
        Brand aar = brandRepository.findBySlug("aarwins").orElse(null);

        saveProject("Web & App Development - Foreign Clients", "web-app-foreign", "Websites & Apps", "Immersive global web systems and international digital ecosystems built for foreign clients.", "/images/WebandApp.png", null, 1);
        saveProject("Web & App Development - Local Clients", "web-app-local", "Websites & Apps", "High-performance bespoke websites and mobile applications built for local businesses.", "/images/shoot.jpeg", null, 2);
        saveProject("PLUS33", "plus33-paris", "Artisanal Coffee", "A cinematic showcase of Parisian specialty coffee culture and brand packaging.", "/images/plus33-cover.jpeg", p33, 3);
        saveProject("AARWINS", "aarwins", "Beverage / Branding", "A premium tropical beverage brand combining storytelling, character design, and e-commerce.", "/images/Aarwins.png", aar, 4);
        saveProject("THEORY OF BLOOM", "theory-of-bloom", "Botanical Tea", "Sensory cinematic branding highlighting the organic ingredients and tea-brewing ritual.", "/images/TOB.png", tob, 5);
        saveProject("TRULY BARE", "truly-bare", "Skincare Luxury", "A calm beige editorial identity defining the essence of soft premium self-care.", "/images/Truly Bare cover.png", tb, 6);
        saveProject("The Archive Collection", "archive-collection", "Branding", "Redefining luxury through minimalist typography and deep contrast.", "/images/MZH07957-Edit.jpg", null, 7);
        saveProject("Luminous Artifacts", "luminous-artifacts", "Jewellery", "Macro-cinematography of the world's most delicate hand-crafted pieces.", "/images/JPP06459-Edit.jpg", null, 8);
    }

    private void saveProject(String title, String slug, String cat, String desc, String img, Brand brand, int displayOrder) {
        PortfolioProject p = new PortfolioProject();
        p.setTitle(title);
        p.setSlug(slug);
        p.setCategories(cat);
        p.setDescription(desc);
        p.setThumbnailImageUrl(img);
        p.setMainImageUrl(img);
        p.setBrand(brand);
        p.setVisible(true);
        p.setDisplayOrder(displayOrder);
        portfolioProjectRepository.save(p);
    }
}
