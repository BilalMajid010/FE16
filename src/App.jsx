
import { useEffect, useRef, useState } from "react";
import CustomInput from "./components/CustomInput";

function App() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: ""
    });

    const [message, setMessage] = useState("");
    const [uncontrolledValue, setUncontrolledValue] = useState("");
    const [search, setSearch] = useState("");
    const [size, setSize] = useState("");

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const phoneRef = useRef(null);
    const uncontrolledRef = useRef(null);
    const searchRef = useRef(null);
    const documentRef = useRef(null);
    const viewerRef = useRef(null);
    const videoRef = useRef(null);
    const clickCount = useRef(0);

    const documents = [
        "React Introduction",
        "JavaScript Basics",
        "HTML Guide",
        "CSS Fundamentals",
        "React Hooks"
    ];

    useEffect(() => {
        searchRef.current.focus();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name.trim()) {
            nameRef.current.focus();
            setMessage("Please enter your name.");
        } else if (!form.email.includes("@")) {
            emailRef.current.focus();
            setMessage("Please enter a valid email.");
        } else if (!form.phone.trim()) {
            phoneRef.current.focus();
            setMessage("Please enter your phone number.");
        } else {
            setMessage("Form submitted successfully!");
        }
    };

    const getUncontrolledValue = () => {
        setUncontrolledValue(uncontrolledRef.current.value);
    };

    const scrollToDocuments = () => {
        documentRef.current.scrollIntoView({
            behavior: "smooth"
        });
    };

    const getSize = () => {
        const box = viewerRef.current.getBoundingClientRect();
        setSize(`Width: ${Math.round(box.width)}px, Height: ${Math.round(box.height)}px`);
    };

    const playVideo = () => {
        videoRef.current.play();
    };

    const pauseVideo = () => {
        videoRef.current.pause();
    };

    const updateClickCount = () => {
        clickCount.current++;
        console.log("Button clicks:", clickCount.current);
    };

    const filteredDocuments = documents.filter((doc) =>
        doc.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">
            <h1>Interactive Form and Document Viewer</h1>

            <section>
                <h2>1. Registration Form</h2>

                <form onSubmit={handleSubmit}>
                    <CustomInput
                        label="Name"
                        ref={nameRef}
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                    />

                    <CustomInput
                        label="Email"
                        ref={emailRef}
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                    />

                    <CustomInput
                        label="Phone"
                        ref={phoneRef}
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                    />

                    <button type="submit">Submit Form</button>
                </form>

                <p>{message}</p>
            </section>

            <section>
                <h2>2. Controlled Input</h2>
                <input
                    value={form.name}
                    onChange={handleChange}
                    name="name"
                    placeholder="Type your name"
                />
                <p>Value from React state: {form.name}</p>
            </section>

            <section>
                <h2>3. Uncontrolled Input</h2>
                <input
                    ref={uncontrolledRef}
                    placeholder="Enter something"
                />
                <button onClick={getUncontrolledValue}>Get Value</button>
                <p>Value from DOM: {uncontrolledValue}</p>
            </section>

            <section>
                <h2>4. Search Documents</h2>
                <input
                    ref={searchRef}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search documents"
                />

                {filteredDocuments.map((doc, index) => (
                    <p key={index}>{doc}</p>
                ))}
            </section>

            <section>
                <h2>5. Scroll to Document Viewer</h2>
                <button onClick={scrollToDocuments}>Go to Documents</button>
            </section>

            <section ref={documentRef} ref={viewerRef}>
                <h2>6. Document Viewer</h2>
                <p>Welcome to the document viewer.</p>
                <p>This section can be used to display document information.</p>
                <button onClick={getSize}>Get Section Size</button>
                <p>{size}</p>
            </section>

            <section>
                <h2>7. Video Controls</h2>
                <video ref={videoRef} width="100%" controls>
                    <source
                        src="https://www.w3schools.com/html/mov_bbb.mp4"
                        type="video/mp4"
                    />
                </video>

                <button onClick={playVideo}>Play</button>
                <button onClick={pauseVideo}>Pause</button>
            </section>

            <section>
                <h2>8. Mutable Value with useRef</h2>
                <button onClick={updateClickCount}>Count Clicks</button>
                <p>Click the button and check the browser console.</p>
            </section>
        </div>
    );
}

export default App;
