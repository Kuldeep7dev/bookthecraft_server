
"use client";

import { axiosInstance } from "@/lib/axiosInstance";
import axios from "axios";
import React, { useRef, useState } from "react";
import {
    Film,
    ImagePlus,
    Upload,
    X,
    IndianRupee,
    FileImage,
    CheckCircle2,
    AlertCircle,
    Loader2,
    CalendarDays,
    ArrowLeft,
    Armchair,
    ChevronDown,
    ChevronUp,
    Search,
} from "lucide-react";

import BreadCrumb from "@/components/BreadCrumb";
import { useRouter } from "next/navigation";

interface movieProps {
    label: string;
    value: string;
}

export default function Page() {
    const [movie, setMovie] = useState({
        title: "",
        description: "",
        cast: "",
        category: [] as string[],
        amount: "",
        releaseDate: "",
        availableSeats: "",
        image: null as File | null,
    });

    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isOption, setIsOption] = useState<boolean>(false);
    const [categorySearch, setCategorySearch] = useState<string>("");

    const fileRef = useRef<HTMLInputElement>(null);

    const breadcrumbItems = [
        {
            title: "Movies",
            link: "/dashboard/movies",
        },
        {
            title: "Create",
            link: "/dashboard/movies/create",
        },
    ];

    // Image Validation
    const handleImageChange = (file?: File) => {
        if (!file) return;

        if (
            !["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
                file.type
            )
        ) {
            setError("Only JPG, JPEG, PNG and WEBP images are allowed.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5 MB.");
            return;
        }

        setError("");
        setMovie((prev) => ({ ...prev, image: file }));
    };

    // Reset Form
    const resetForm = () => {
        setMovie({
            title: "",
            description: "",
            cast: "",
            category: [],
            amount: "",
            releaseDate: "",
            availableSeats: "",
            image: null,
        });

        setError("");
        setSuccess("");

        if (fileRef.current) {
            fileRef.current.value = "";
        }
    };

    // Submit Form
    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            if (
                !movie.title.trim() ||
                !movie.description.trim() ||
                !movie.cast.trim() ||
                movie.category.length === 0 ||
                !movie.amount ||
                !movie.releaseDate ||
                !movie.availableSeats ||
                !movie.image
            ) {
                setError("Please fill in all fields.");
                return;
            }

            // Ticket Price Validation
            if (
                !Number.isFinite(Number(movie.amount)) ||
                Number(movie.amount) < 0
            ) {
                setError("Please enter a valid ticket price.");
                return;
            }

            // Available Seats Validation
            if (
                !Number.isInteger(Number(movie.availableSeats)) ||
                Number(movie.availableSeats) < 1
            ) {
                setError("Please enter a valid available seats count.");
                return;
            }

            // Release Date Validation
            const releaseDate = new Date(
                `${movie.releaseDate}T00:00:00`
            );

            if (Number.isNaN(releaseDate.getTime())) {
                setError("Please enter a valid release date.");
                return;
            }

            // Form Data
            const formData = new FormData();

            formData.append("title", movie.title.trim());
            formData.append("description", movie.description.trim());
            formData.append("cast", movie.cast);
            const selectedCategories = movie.category.map((value) =>
                MOVIE_CATEGORIES.find((category) => category.value === value)
            );
            if (selectedCategories.some((category) => !category)) {
                setError("Please select a valid movie category.");
                return;
            }
            // Store category labels; the selector state uses URL-safe values.
            selectedCategories.forEach((category) => {
                if (category) formData.append("category", category.label);
            });
            formData.append("amount", movie.amount);
            formData.append("releaseDate", movie.releaseDate);

            formData.append(
                "availableSeats",
                movie.availableSeats
            );

            formData.append("image", movie.image);

            // API Request
            const res = await axiosInstance.post("/movies", formData);

            const id = res.data.movie._id;
            setMovie({
                title: "",
                description: "",
                cast: "",
                category: [],
                amount: "",
                releaseDate: "",
                availableSeats: "",
                image: null,
            });

            if (fileRef.current) {
                fileRef.current.value = "";
            }

            router.push(`/dashboard/movies/${id}`);

        } catch (error) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Something went wrong."
                );
            } else {
                setError("Something went wrong.");
            }
        } finally {
            setLoading(false);
        }
    };

    const MOVIE_CATEGORIES: movieProps[] = [
        { label: "Action", value: "action" },
        { label: "Action Comedy", value: "action-comedy" },
        { label: "Action Drama", value: "action-drama" },
        { label: "Action Thriller", value: "action-thriller" },
        { label: "Adventure", value: "adventure" },
        { label: "Adventure Comedy", value: "adventure-comedy" },
        { label: "Adventure Drama", value: "adventure-drama" },
        { label: "Adventure Fantasy", value: "adventure-fantasy" },
        { label: "Animation", value: "animation" },
        { label: "Anime", value: "anime" },
        { label: "Adult Animation", value: "adult-animation" },
        { label: "Animated Comedy", value: "animated-comedy" },
        { label: "Animated Drama", value: "animated-drama" },
        { label: "Animated Fantasy", value: "animated-fantasy" },
        { label: "Animated Adventure", value: "animated-adventure" },
        { label: "Stop Motion", value: "stop-motion" },
        { label: "Traditional Animation", value: "traditional-animation" },
        { label: "Computer Animation", value: "computer-animation" },
        { label: "Comedy", value: "comedy" },
        { label: "Black Comedy", value: "black-comedy" },
        { label: "Dark Comedy", value: "dark-comedy" },
        { label: "Romantic Comedy", value: "romantic-comedy" },
        { label: "Slapstick Comedy", value: "slapstick-comedy" },
        { label: "Satire", value: "satire" },
        { label: "Spritual", value: "spritual" },
        { label: "Parody", value: "parody" },
        { label: "Political Satire", value: "political-satire" },
        { label: "Screwball Comedy", value: "screwball-comedy" },
        { label: "Surreal Comedy", value: "surreal-comedy" },
        { label: "Situational Comedy", value: "situational-comedy" },
        { label: "Buddy Comedy", value: "buddy-comedy" },
        { label: "Teen Comedy", value: "teen-comedy" },
        { label: "Family Comedy", value: "family-comedy" },
        { label: "Workplace Comedy", value: "workplace-comedy" },
        { label: "Crime", value: "crime" },
        { label: "Crime Drama", value: "crime-drama" },
        { label: "Crime Thriller", value: "crime-thriller" },
        { label: "Gangster", value: "gangster" },
        { label: "Mafia", value: "mafia" },
        { label: "Heist", value: "heist" },
        { label: "Detective", value: "detective" },
        { label: "Police Procedural", value: "police-procedural" },
        { label: "Legal Crime", value: "legal-crime" },
        { label: "Organized Crime", value: "organized-crime" },
        { label: "True Crime", value: "true-crime" },
        { label: "Mystery", value: "mystery" },
        { label: "Murder Mystery", value: "murder-mystery" },
        { label: "Whodunit", value: "whodunit" },
        { label: "Detective Mystery", value: "detective-mystery" },
        { label: "Supernatural Mystery", value: "supernatural-mystery" },
        { label: "Psychological Mystery", value: "psychological-mystery" },
        { label: "Drama", value: "drama" },
        { label: "Historical Drama", value: "historical-drama" },
        { label: "Political Drama", value: "political-drama" },
        { label: "Legal Drama", value: "legal-drama" },
        { label: "Medical Drama", value: "medical-drama" },
        { label: "Family Drama", value: "family-drama" },
        { label: "Teen Drama", value: "teen-drama" },
        { label: "Romantic Drama", value: "romantic-drama" },
        { label: "Social Drama", value: "social-drama" },
        { label: "Psychological Drama", value: "psychological-drama" },
        { label: "Melodrama", value: "melodrama" },
        { label: "Tragedy", value: "tragedy" },
        { label: "Coming of Age", value: "coming-of-age" },
        { label: "Period Drama", value: "period-drama" },
        { label: "Fantasy", value: "fantasy" },
        { label: "Dark Fantasy", value: "dark-fantasy" },
        { label: "Epic Fantasy", value: "epic-fantasy" },
        { label: "Urban Fantasy", value: "urban-fantasy" },
        { label: "High Fantasy", value: "high-fantasy" },
        { label: "Low Fantasy", value: "low-fantasy" },
        { label: "Fairy Tale", value: "fairy-tale" },
        { label: "Mythological Fantasy", value: "mythological-fantasy" },
        { label: "Sword and Sorcery", value: "sword-and-sorcery" },
        { label: "Magical Realism", value: "magical-realism" },
        { label: "Science Fantasy", value: "science-fantasy" },
        { label: "Horror", value: "horror" },
        { label: "Psychological Horror", value: "psychological-horror" },
        { label: "Supernatural Horror", value: "supernatural-horror" },
        { label: "Body Horror", value: "body-horror" },
        { label: "Gothic Horror", value: "gothic-horror" },
        { label: "Cosmic Horror", value: "cosmic-horror" },
        { label: "Folk Horror", value: "folk-horror" },
        { label: "Slasher", value: "slasher" },
        { label: "Monster Horror", value: "monster-horror" },
        { label: "Zombie Horror", value: "zombie-horror" },
        { label: "Vampire Horror", value: "vampire-horror" },
        { label: "Werewolf Horror", value: "werewolf-horror" },
        { label: "Found Footage Horror", value: "found-footage-horror" },
        { label: "Paranormal Horror", value: "paranormal-horror" },
        { label: "Survival Horror", value: "survival-horror" },
        { label: "Religious Horror", value: "religious-horror" },
        { label: "Occult Horror", value: "occult-horror" },
        { label: "Comedy Horror", value: "comedy-horror" },
        { label: "Sci-Fi Horror", value: "sci-fi-horror" },
        { label: "Splatter Horror", value: "splatter-horror" },
        { label: "Thriller", value: "thriller" },
        { label: "Psychological Thriller", value: "psychological-thriller" },
        { label: "Political Thriller", value: "political-thriller" },
        { label: "Conspiracy Thriller", value: "conspiracy-thriller" },
        { label: "Erotic Thriller", value: "erotic-thriller" },
        { label: "Legal Thriller", value: "legal-thriller" },
        { label: "Medical Thriller", value: "medical-thriller" },
        { label: "Techno Thriller", value: "techno-thriller" },
        { label: "Spy Thriller", value: "spy-thriller" },
        { label: "Supernatural Thriller", value: "supernatural-thriller" },
        { label: "Survival Thriller", value: "survival-thriller" },
        { label: "Disaster Thriller", value: "disaster-thriller" },
        { label: "Mystery Thriller", value: "mystery-thriller" },
        { label: "Romantic Thriller", value: "romantic-thriller" },
        { label: "Suspense", value: "suspense" },
        { label: "Sci-Fi", value: "sci-fi" },
        { label: "Cyberpunk", value: "cyberpunk" },
        { label: "Steampunk", value: "steampunk" },
        { label: "Space Opera", value: "space-opera" },
        { label: "Space Exploration", value: "space-exploration" },
        { label: "Alien Invasion", value: "alien-invasion" },
        { label: "Time Travel", value: "time-travel" },
        { label: "Time Loop", value: "time-loop" },
        { label: "Dystopian", value: "dystopian" },
        { label: "Utopian", value: "utopian" },
        { label: "Post Apocalyptic", value: "post-apocalyptic" },
        { label: "Apocalyptic", value: "apocalyptic" },
        { label: "Artificial Intelligence", value: "artificial-intelligence" },
        { label: "Robotics", value: "robotics" },
        { label: "Virtual Reality", value: "virtual-reality" },
        { label: "Alternate History", value: "alternate-history" },
        { label: "Military Sci-Fi", value: "military-sci-fi" },
        { label: "Hard Sci-Fi", value: "hard-sci-fi" },
        { label: "Soft Sci-Fi", value: "soft-sci-fi" },
        { label: "Biopunk", value: "biopunk" },
        { label: "Climate Fiction", value: "climate-fiction" },
        { label: "Romance", value: "romance" },
        { label: "Historical Romance", value: "historical-romance" },
        { label: "Teen Romance", value: "teen-romance" },
        { label: "Tragic Romance", value: "tragic-romance" },
        { label: "Fantasy Romance", value: "fantasy-romance" },
        { label: "Sci-Fi Romance", value: "sci-fi-romance" },
        { label: "Period Romance", value: "period-romance" },
        { label: "Romantic Thriller", value: "romantic-thriller" },
        { label: "Romantic Fantasy", value: "romantic-fantasy" },
        { label: "War", value: "war" },
        { label: "Anti War", value: "anti-war" },
        { label: "War Drama", value: "war-drama" },
        { label: "War Action", value: "war-action" },
        { label: "War Romance", value: "war-romance" },
        { label: "Military", value: "military" },
        { label: "Military History", value: "military-history" },
        { label: "Battle Film", value: "battle-film" },
        { label: "Prisoner of War", value: "prisoner-of-war" },
        { label: "Western", value: "western" },
        { label: "Spaghetti Western", value: "spaghetti-western" },
        { label: "Revisionist Western", value: "revisionist-western" },
        { label: "Modern Western", value: "modern-western" },
        { label: "Western Comedy", value: "western-comedy" },
        { label: "Western Drama", value: "western-drama" },
        { label: "Musical", value: "musical" },
        { label: "Musical Comedy", value: "musical-comedy" },
        { label: "Musical Drama", value: "musical-drama" },
        { label: "Dance Film", value: "dance-film" },
        { label: "Concert Film", value: "concert-film" },
        { label: "Music Biography", value: "music-biography" },
        { label: "Documentary", value: "documentary" },
        { label: "Nature Documentary", value: "nature-documentary" },
        { label: "Wildlife Documentary", value: "wildlife-documentary" },
        { label: "Historical Documentary", value: "historical-documentary" },
        { label: "Political Documentary", value: "political-documentary" },
        { label: "Social Documentary", value: "social-documentary" },
        { label: "Scientific Documentary", value: "scientific-documentary" },
        { label: "Crime Documentary", value: "crime-documentary" },
        { label: "Sports Documentary", value: "sports-documentary" },
        { label: "Music Documentary", value: "music-documentary" },
        { label: "Travel Documentary", value: "travel-documentary" },
        { label: "Biographical Documentary", value: "biographical-documentary" },
        { label: "Investigative Documentary", value: "investigative-documentary" },
        { label: "Mockumentary", value: "mockumentary" },
        { label: "Experimental Documentary", value: "experimental-documentary" },
        { label: "Biography", value: "biography" },
        { label: "Autobiography", value: "autobiography" },
        { label: "Biopic", value: "biopic" },
        { label: "Historical", value: "historical" },
        { label: "Historical Epic", value: "historical-epic" },
        { label: "Ancient History", value: "ancient-history" },
        { label: "Medieval", value: "medieval" },
        { label: "Renaissance", value: "renaissance" },
        { label: "Victorian Era", value: "victorian-era" },
        { label: "World War I", value: "world-war-i" },
        { label: "World War II", value: "world-war-ii" },
        { label: "Cold War", value: "cold-war" },
        { label: "Family", value: "family" },
        { label: "Children", value: "children" },
        { label: "Educational", value: "educational" },
        { label: "School", value: "school" },
        { label: "Teen", value: "teen" },
        { label: "Coming of Age", value: "coming-of-age" },
        { label: "Sports", value: "sports" },
        { label: "Sports Drama", value: "sports-drama" },
        { label: "Sports Comedy", value: "sports-comedy" },
        { label: "Sports Biography", value: "sports-biography" },
        { label: "Football", value: "football" },
        { label: "Basketball", value: "basketball" },
        { label: "Cricket", value: "cricket" },
        { label: "Baseball", value: "baseball" },
        { label: "Boxing", value: "boxing" },
        { label: "Wrestling", value: "wrestling" },
        { label: "Martial Arts", value: "martial-arts" },
        { label: "Racing", value: "racing" },
        { label: "Motorsports", value: "motorsports" },
        { label: "Olympic Sports", value: "olympic-sports" },
        { label: "Extreme Sports", value: "extreme-sports" },
        { label: "Superhero", value: "superhero" },
        { label: "Superhero Action", value: "superhero-action" },
        { label: "Superhero Comedy", value: "superhero-comedy" },
        { label: "Superhero Drama", value: "superhero-drama" },
        { label: "Supervillain", value: "supervillain" },
        { label: "Comic Book Adaptation", value: "comic-book-adaptation" },
        { label: "Noir", value: "noir" },
        { label: "Neo Noir", value: "neo-noir" },
        { label: "Tech Noir", value: "tech-noir" },
        { label: "Crime Noir", value: "crime-noir" },
        { label: "Romantic Noir", value: "romantic-noir" },
        { label: "Disaster", value: "disaster" },
        { label: "Natural Disaster", value: "natural-disaster" },
        { label: "Earthquake", value: "earthquake" },
        { label: "Volcanic Disaster", value: "volcanic-disaster" },
        { label: "Tsunami", value: "tsunami" },
        { label: "Hurricane", value: "hurricane" },
        { label: "Flood", value: "flood" },
        { label: "Avalanche", value: "avalanche" },
        { label: "Pandemic", value: "pandemic" },
        { label: "Nuclear Disaster", value: "nuclear-disaster" },
        { label: "Survival", value: "survival" },
        { label: "Wilderness Survival", value: "wilderness-survival" },
        { label: "Ocean Survival", value: "ocean-survival" },
        { label: "Mountain Survival", value: "mountain-survival" },
        { label: "Space Survival", value: "space-survival" },
        { label: "Desert Survival", value: "desert-survival" },
        { label: "Political", value: "political" },
        { label: "Political Comedy", value: "political-comedy" },
        { label: "Political Thriller", value: "political-thriller" },
        { label: "Political Satire", value: "political-satire" },
        { label: "Religious", value: "religious" },
        { label: "Spiritual", value: "spiritual" },
        { label: "Faith Based", value: "faith-based" },
        { label: "Biblical", value: "biblical" },
        { label: "Mythology", value: "mythology" },
        { label: "Philosophical", value: "philosophical" },
        { label: "Existential", value: "existential" },
        { label: "Psychological", value: "psychological" },
        { label: "Character Study", value: "character-study" },
        { label: "Mind Bending", value: "mind-bending" },
        { label: "Dreamlike", value: "dreamlike" },
        { label: "Surrealism", value: "surrealism" },
        { label: "Absurdist", value: "absurdist" },
        { label: "Avant Garde", value: "avant-garde" },
        { label: "Experimental", value: "experimental" },
        { label: "Abstract", value: "abstract" },
        { label: "Arthouse", value: "arthouse" },
        { label: "Independent", value: "independent" },
        { label: "Cult Film", value: "cult-film" },
        { label: "B Movie", value: "b-movie" },
        { label: "Exploitation", value: "exploitation" },
        { label: "Blaxploitation", value: "blaxploitation" },
        { label: "Road Movie", value: "road-movie" },
        { label: "Travel Adventure", value: "travel-adventure" },
        { label: "Chase Film", value: "chase-film" },
        { label: "Prison Film", value: "prison-film" },
        { label: "Courtroom", value: "courtroom" },
        { label: "Heist Comedy", value: "heist-comedy" },
        { label: "Revenge", value: "revenge" },
        { label: "Vigilante", value: "vigilante" },
        { label: "Rescue", value: "rescue" },
        { label: "Espionage", value: "espionage" },
        { label: "Spy", value: "spy" },
        { label: "Martial Arts", value: "martial-arts" },
        { label: "Kung Fu", value: "kung-fu" },
        { label: "Samurai", value: "samurai" },
        { label: "Ninja", value: "ninja" },
        { label: "Wuxia", value: "wuxia" },
        { label: "Kaiju", value: "kaiju" },
        { label: "Monster", value: "monster" },
        { label: "Creature Feature", value: "creature-feature" },
        { label: "Mermaid", value: "mermaid" },
        { label: "Pirate", value: "pirate" },
        { label: "Swashbuckler", value: "swashbuckler" },
        { label: "Treasure Hunt", value: "treasure-hunt" },
        { label: "Jungle Adventure", value: "jungle-adventure" },
        { label: "Underwater Adventure", value: "underwater-adventure" },
        { label: "Space Adventure", value: "space-adventure" },
        { label: "Island Adventure", value: "island-adventure" },
        { label: "Short Film", value: "short-film" },
        { label: "Feature Film", value: "feature-film" },
        { label: "Silent Film", value: "silent-film" },
        { label: "Anthology", value: "anthology" },
        { label: "Omnibus Film", value: "omnibus-film" },
        { label: "One Room Film", value: "one-room-film" },
        { label: "Single Location", value: "single-location" },
        { label: "Real Time", value: "real-time" },
        { label: "Nonlinear Narrative", value: "nonlinear-narrative" },
        { label: "Flashback Narrative", value: "flashback-narrative" },
        { label: "Ensemble Film", value: "ensemble-film" },
        { label: "Chamber Drama", value: "chamber-drama" },
        { label: "Docudrama", value: "docudrama" },
        { label: "Hybrid Documentary", value: "hybrid-documentary" },
        { label: "Experimental Animation", value: "experimental-animation" },
        { label: "Puppet Animation", value: "puppet-animation" },
        { label: "Claymation", value: "claymation" },
        { label: "Rotoscope Animation", value: "rotoscope-animation" },
        { label: "Stop Motion Animation", value: "stop-motion-animation" },
        { label: "Educational Animation", value: "educational-animation" },
        { label: "Family Adventure", value: "family-adventure" },
        { label: "Family Fantasy", value: "family-fantasy" },
        { label: "Family Drama", value: "family-drama" },
        { label: "Teen Horror", value: "teen-horror" },
        { label: "Teen Thriller", value: "teen-thriller" },
        { label: "Teen Fantasy", value: "teen-fantasy" },
        { label: "Teen Adventure", value: "teen-adventure" },
        { label: "Teen Romance", value: "teen-romance" },
        { label: "Workplace Drama", value: "workplace-drama" },
        { label: "Medical Thriller", value: "medical-thriller" },
        { label: "Medical Mystery", value: "medical-mystery" },
        { label: "Hospital Drama", value: "hospital-drama" },
        { label: "Legal Thriller", value: "legal-thriller" },
        { label: "Courtroom Drama", value: "courtroom-drama" },
        { label: "Journalism Drama", value: "journalism-drama" },
        { label: "Investigative Thriller", value: "investigative-thriller" },
        { label: "Corporate Thriller", value: "corporate-thriller" },
        { label: "Financial Thriller", value: "financial-thriller" },
        { label: "Technological Thriller", value: "technological-thriller" },
        { label: "Environmental Drama", value: "environmental-drama" },
        { label: "Environmental Thriller", value: "environmental-thriller" },
        { label: "Climate Disaster", value: "climate-disaster" },
        { label: "Animal Adventure", value: "animal-adventure" },
        { label: "Animal Drama", value: "animal-drama" },
        { label: "Animal Comedy", value: "animal-comedy" },
        { label: "Pet Film", value: "pet-film" },
        { label: "Horse Film", value: "horse-film" },
        { label: "Dog Film", value: "dog-film" },
        { label: "Cat Film", value: "cat-film" },
        { label: "Food Film", value: "food-film" },
        { label: "Cooking Drama", value: "cooking-drama" },
        { label: "Culinary Comedy", value: "culinary-comedy" },
        { label: "Fashion Drama", value: "fashion-drama" },
        { label: "Fashion Comedy", value: "fashion-comedy" },
        { label: "Dance Drama", value: "dance-drama" },
        { label: "Dance Romance", value: "dance-romance" },
        { label: "Art Film", value: "art-film" },
        { label: "Artist Biography", value: "artist-biography" },
        { label: "Literary Adaptation", value: "literary-adaptation" },
        { label: "Based on a True Story", value: "based-on-a-true-story" },
        { label: "Historical Fiction", value: "historical-fiction" },
        { label: "Alternate Reality", value: "alternate-reality" },
        { label: "Multiverse", value: "multiverse" },
        { label: "Parallel Universe", value: "parallel-universe" },
        { label: "Supernatural", value: "supernatural" },
        { label: "Ghost Story", value: "ghost-story" },
        { label: "Witchcraft", value: "witchcraft" },
        { label: "Demon", value: "demon" },
        { label: "Angel", value: "angel" },
        { label: "Possession", value: "possession" },
        { label: "Haunted House", value: "haunted-house" },
        { label: "Folklore", value: "folklore" },
        { label: "Urban Legend", value: "urban-legend" },
        { label: "Fairy Tale Adaptation", value: "fairy-tale-adaptation" },
        { label: "Mythological Adventure", value: "mythological-adventure" },
        { label: "Epic", value: "epic" },
        { label: "Epic Adventure", value: "epic-adventure" },
        { label: "Epic Drama", value: "epic-drama" },
        { label: "Epic Romance", value: "epic-romance" },
        { label: "Epic War", value: "epic-war" },
        { label: "Tragic Comedy", value: "tragic-comedy" },
        { label: "Romantic Tragedy", value: "romantic-tragedy" },
        { label: "Comedy Drama", value: "comedy-drama" },
        { label: "Action Fantasy", value: "action-fantasy" },
        { label: "Action Sci-Fi", value: "action-sci-fi" },
        { label: "Action Adventure", value: "action-adventure" },
        { label: "Fantasy Adventure", value: "fantasy-adventure" },
        { label: "Mystery Drama", value: "mystery-drama" },
        { label: "Mystery Comedy", value: "mystery-comedy" },
        { label: "Crime Comedy", value: "crime-comedy" },
        { label: "Crime Romance", value: "crime-romance" },
        { label: "Horror Comedy", value: "horror-comedy" },
        { label: "Horror Drama", value: "horror-drama" },
        { label: "Fantasy Comedy", value: "fantasy-comedy" },
        { label: "Fantasy Drama", value: "fantasy-drama" },
        { label: "Sci-Fi Comedy", value: "sci-fi-comedy" },
        { label: "Sci-Fi Drama", value: "sci-fi-drama" },
        { label: "Sci-Fi Thriller", value: "sci-fi-thriller" },
        { label: "Sci-Fi Adventure", value: "sci-fi-adventure" },
        { label: "War Comedy", value: "war-comedy" },
        { label: "War Documentary", value: "war-documentary" },
        { label: "Western Adventure", value: "western-adventure" },
        { label: "Western Thriller", value: "western-thriller" },
        { label: "Historical Thriller", value: "historical-thriller" },
        { label: "Historical Mystery", value: "historical-mystery" },
        { label: "Historical Adventure", value: "historical-adventure" },
        { label: "Historical Romance", value: "historical-romance" },
        { label: "Political History", value: "political-history" },
        { label: "Social Realism", value: "social-realism" },
        { label: "Kitchen Sink Drama", value: "kitchen-sink-drama" },
        { label: "Human Rights", value: "human-rights" },
        { label: "Immigration Drama", value: "immigration-drama" },
        { label: "Coming of Age Drama", value: "coming-of-age-drama" },
        { label: "Coming of Age Comedy", value: "coming-of-age-comedy" },
        { label: "Coming of Age Romance", value: "coming-of-age-romance" },
        { label: "Friendship", value: "friendship" },
        { label: "Buddy Film", value: "buddy-film" },
        { label: "Fatherhood", value: "fatherhood" },
        { label: "Motherhood", value: "motherhood" },
        { label: "Marriage Drama", value: "marriage-drama" },
        { label: "Divorce Drama", value: "divorce-drama" },
        { label: "Domestic Drama", value: "domestic-drama" },
        { label: "Relationship Drama", value: "relationship-drama" },
        { label: "Reunion Film", value: "reunion-film" },
        { label: "Road Trip Comedy", value: "road-trip-comedy" },
        { label: "Road Trip Drama", value: "road-trip-drama" },
        { label: "Travel Comedy", value: "travel-comedy" },
        { label: "Travel Documentary", value: "travel-documentary" }
    ] as const;

    return (
        <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col">

            {/* Navbar */}
            <div className="sticky top-0 z-30 -mx-4 -mt-4 mb-2 flex shrink-0 items-center justify-between bg-secondary px-4 py-3 sm:px-8">
                <BreadCrumb items={breadcrumbItems} />

                <button
                    type="button"
                    onClick={() => router.back()}
                    className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>
            </div>

            {/* Main Content */}
            <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto bg-secondary px-3 py-3 text-white sm:px-5 lg:overflow-y-hidden lg:px-8">

                <div className="mx-auto my-auto w-full max-w-362.5">

                    {/* Header */}
                    <div className="mb-3">

                        <p className="mb-1 text-xs font-medium text-white/60">
                            MOVIE MANAGEMENT
                        </p>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Add New Movie
                        </h1>
                    </div>

                    {/* Form Card */}
                    <form
                        onSubmit={handleSubmit}
                        className="grid min-w-0 grid-cols-1 items-start gap-4 rounded-2xl bg-white p-4 text-gray-900 shadow-xl sm:p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] xl:gap-5"
                    >

                        {/* Left: Movie Details */}
                        <div className="min-w-0 space-y-3">

                            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100 text-secondary">
                                    <Film size={19} />
                                </div>

                                <div>
                                    <h2 className="text-sm font-bold">
                                        Movie Information
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Enter the basic movie details
                                    </p>
                                </div>
                            </div>

                            {/* Title */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Movie Title <span className="text-secondary">*</span>
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter movie title"
                                    value={movie.title}
                                    onChange={(e) =>
                                        setMovie({ ...movie, title: e.target.value })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Description <span className="text-secondary">*</span>
                                </label>

                                <textarea
                                    rows={3}
                                    placeholder="Write a short description about the movie..."
                                    value={movie.description}
                                    onChange={(e) =>
                                        setMovie({ ...movie, description: e.target.value })
                                    }
                                    className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            {/* Cast */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Cast <span className="text-secondary">*</span>
                                </label>

                                <input
                                    type="text"
                                    placeholder="Actor One, Actor Two"
                                    value={movie.cast}
                                    onChange={(e) =>
                                        setMovie({ ...movie, cast: e.target.value })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />

                                <p className="mt-1 text-xs text-gray-400">
                                    Separate cast names with commas.
                                </p>
                            </div>

                            {/* Category */}
                            <div className="relative">
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Category <span className="text-secondary">*</span>
                                </label>

                                {/* Floating Dropdown */}
                                {isOption && (
                                    <div className="absolute bottom-full left-0 z-50 mb-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">

                                        {/* Search */}
                                        <div className="border-b border-gray-100 p-2.5">
                                            <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3">
                                                <Search size={16} className="text-gray-400" />

                                                <input
                                                    type="text"
                                                    placeholder="Search category..."
                                                    value={categorySearch}
                                                    onChange={(e) =>
                                                        setCategorySearch(e.target.value)
                                                    }
                                                    className="w-full bg-transparent py-2.5 text-sm text-gray-800 outline-none"
                                                />
                                            </div>
                                        </div>

                                        {/* Options */}
                                        <div className="max-h-52 overflow-y-auto p-2">
                                            {MOVIE_CATEGORIES
                                                .filter(
                                                    (category, index, categories) =>
                                                        categories.findIndex(
                                                            (item) => item.value === category.value
                                                        ) === index
                                                )
                                                .filter((category) =>
                                                    category.label
                                                        .toLowerCase()
                                                        .includes(categorySearch.toLowerCase())
                                                )

                                                .map((category) => (
                                                    (() => {
                                                        const isSelected = movie.category.includes(category.value);

                                                        return (
                                                            <button
                                                                key={category.value}
                                                                type="button"
                                                                aria-pressed={isSelected}
                                                                onClick={() => {
                                                                    setMovie((prev) => ({
                                                                        ...prev,
                                                                        category: isSelected
                                                                            ? prev.category.filter((value) => value !== category.value)
                                                                            : [...prev.category, category.value],
                                                                    }));
                                                                }}
                                                                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${isSelected
                                                                    ? "bg-purple-50 text-secondary"
                                                                    : "text-gray-700 hover:bg-purple-50 hover:text-secondary"
                                                                    }`}
                                                            >
                                                                {category.label}
                                                                <span className={`flex h-4 w-4 items-center justify-center rounded border ${isSelected
                                                                    ? "border-secondary bg-secondary text-white"
                                                                    : "border-gray-300"
                                                                    }`}>
                                                                    {isSelected ? "✓" : null}
                                                                </span>
                                                            </button>
                                                        );
                                                    })()
                                                ))}
                                        </div>
                                    </div>
                                )}

                                {/* Select Button */}
                                <button
                                    type="button"
                                    onClick={() => setIsOption((prev) => !prev)}
                                    className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-800 transition focus:border-secondary"
                                >
                                    <span>
                                        {movie.category.length
                                            ? `${movie.category.length} categor${movie.category.length === 1 ? "y" : "ies"} selected`
                                            : "Select movie categories"}
                                    </span>

                                    {isOption
                                        ? <ChevronUp size={17} />
                                        : <ChevronDown size={17} />
                                    }
                                </button>

                                {movie.category.length > 0 && (
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {movie.category.map((value) => {
                                            const selectedCategory = MOVIE_CATEGORIES.find(
                                                (category) => category.value === value
                                            );

                                            if (!selectedCategory) return null;

                                            return (
                                                <span
                                                    key={value}
                                                    className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-1 text-xs font-medium text-secondary"
                                                >
                                                    {selectedCategory.label}
                                                    <button
                                                        type="button"
                                                        aria-label={`Remove ${selectedCategory.label}`}
                                                        onClick={() => setMovie((prev) => ({
                                                            ...prev,
                                                            category: prev.category.filter((item) => item !== value),
                                                        }))}
                                                        className="rounded-full p-0.5 hover:bg-purple-200"
                                                    >
                                                        <X size={13} />
                                                    </button>
                                                </span>
                                            );
                                        })}
                                    </div>
                                )}

                                <p className="mt-1 text-xs text-gray-400">
                                    Select one or more movie categories.
                                </p>
                            </div>

                            {/* Ticket Price */}
                            <div>
                                <label className="mb-1.5 block text-sm font-semibold">
                                    Ticket Price <span className="text-secondary">*</span>
                                </label>

                                <div className="relative">
                                    <IndianRupee
                                        size={16}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="Enter ticket price"
                                        value={movie.amount}
                                        onChange={(e) =>
                                            setMovie({ ...movie, amount: e.target.value })
                                        }
                                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                    />
                                </div>

                                <p className="mt-1 text-xs text-gray-400">
                                    Price for one ticket.
                                </p>
                            </div>

                            {/* Available Seats */}
                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
                                    <Armchair size={16} className="text-secondary" />
                                    Available Seats <span className="text-secondary">*</span>
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    step="1"
                                    placeholder="Enter total available seats"
                                    value={movie.availableSeats}
                                    onChange={(e) =>
                                        setMovie({
                                            ...movie,
                                            availableSeats: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />

                                <p className="mt-1 text-xs text-gray-400">
                                    Total tickets available for this movie.
                                </p>
                            </div>

                            {/* Release Date */}
                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
                                    <CalendarDays size={16} className="text-secondary" />
                                    Release Date <span className="text-secondary">*</span>
                                </label>

                                <input
                                    type="date"
                                    value={movie.releaseDate}
                                    onChange={(e) =>
                                        setMovie({
                                            ...movie,
                                            releaseDate: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-purple-100"
                                />

                                <p className="mt-1 text-xs text-gray-400">
                                    Select the movie's theatrical release date.
                                </p>
                            </div>

                        </div>

                        {/* Right: Movie Poster */}
                        <div className="min-w-0">

                            <div className="mb-3 flex items-center gap-3 border-b border-gray-100 pb-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100 text-secondary">
                                    <ImagePlus size={19} />
                                </div>

                                <div>
                                    <h2 className="text-sm font-bold">
                                        Movie Poster
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Upload a poster image
                                    </p>
                                </div>
                            </div>

                            <input
                                ref={fileRef}
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                className="hidden"
                                onChange={(e) =>
                                    handleImageChange(e.target.files?.[0])
                                }
                            />

                            {movie.image ? (
                                <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50">

                                    <img
                                        src={URL.createObjectURL(movie.image)}
                                        alt="Movie poster preview"
                                        className="h-64 w-full object-contain"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMovie({
                                                ...movie,
                                                image: null,
                                            });

                                            if (fileRef.current) {
                                                fileRef.current.value = "";
                                            }
                                        }}
                                        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-500"
                                        aria-label="Remove image"
                                    >
                                        <X size={17} />
                                    </button>

                                    <div className="border-t border-gray-200 p-3">
                                        <div className="flex items-center gap-2 text-sm font-medium">
                                            <FileImage
                                                size={16}
                                                className="text-secondary"
                                            />

                                            <span className="truncate">
                                                {movie.image.name}
                                            </span>
                                        </div>

                                        <p className="mt-1 text-xs text-gray-400">
                                            {(movie.image.size / (1024 * 1024)).toFixed(2)} MB
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => fileRef.current?.click()}
                                    className="flex min-h-64 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-purple-200 bg-purple-50/50 px-5 text-center transition hover:border-secondary hover:bg-purple-50"
                                >
                                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-secondary">
                                        <Upload size={24} />
                                    </div>

                                    <p className="text-sm font-semibold text-gray-800">
                                        Click to upload poster
                                    </p>

                                    <p className="mt-2 text-xs text-gray-500">
                                        PNG, JPG or WEBP
                                    </p>

                                    <p className="mt-1 text-xs text-gray-400">
                                        Maximum file size: 5 MB
                                    </p>
                                </button>
                            )}

                            {/* Poster Guidelines */}
                            <div className="mt-3 rounded-lg bg-gray-50 p-3">
                                <p className="text-xs font-semibold text-gray-700">
                                    Poster guidelines
                                </p>

                                <p className="mt-1 text-xs leading-5 text-gray-500">
                                    Use a clear, high-quality movie poster.
                                    Portrait images work best for movie listings.
                                </p>
                            </div>

                        </div>

                        {/* Feedback + Submit */}
                        <div className="min-w-0 space-y-2 lg:col-span-2">

                            {error && (
                                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-2.5 text-sm text-red-600">
                                    <AlertCircle size={17} />
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="flex items-center gap-2 rounded-lg bg-green-50 p-2.5 text-sm text-green-700">
                                    <CheckCircle2 size={17} />
                                    {success}
                                </div>
                            )}

                            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    disabled={loading}
                                    className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Reset Form
                                </button>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex items-center justify-center gap-2 rounded-lg bg-secondary px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 size={17} className="animate-spin" />
                                            Adding Movie...
                                        </>
                                    ) : (
                                        <>
                                            <Upload size={17} />
                                            Add Movie
                                        </>
                                    )}
                                </button>

                            </div>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}
