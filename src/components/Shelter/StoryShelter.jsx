import "../../assets/css/StoryShelter.css";

const StoryShelter = () => {
  const successStories = [
    {
      id: 1,
      title: "Booby's New Beginning",
      story:
        "Booby was found abandoned on the streets of Hanoi, scared and malnourished. After months of care and rehabilitation at Happy Paws Shelter, he transformed into the most loving and energetic companion. Today, Booby lives happily with the Johnson family, where he enjoys daily runs in the park and has become the neighborhood's favorite dog. His journey from a scared stray to a beloved family member shows the incredible resilience of rescue animals.",
      petName: "Booby",
      adoptionDate: "2025-07-20",
      family: "The Johnson Family",
    },
    {
      id: 2,
      title: "Kitty's Perfect Match",
      story:
        "When Kitty first arrived at our shelter, she was extremely shy and would hide from everyone. Our dedicated volunteers spent weeks gaining her trust with gentle patience and love. After finding her perfect match with Ms. Sarah, a retired teacher who understood her need for quiet companionship, Kitty has blossomed into a confident and affectionate cat. She now spends her days basking in sunny windows and purring contentedly on Sarah's lap.",
      petName: "Kitty",
      adoptionDate: "2025-06-10",
      family: "Ms. Sarah Thompson",
    },
    {
      id: 3,
      title: "Luna's Adventure Begins",
      story:
        "Luna was just a tiny puppy when she was rescued from unsafe conditions. Despite her rough start, she showed incredible spirit and playfulness. The Martinez family fell in love with her energy and determination. Now, Luna is living her best life with two children who adore her, and she has become their adventure buddy for hiking trips and beach visits. Her story proves that every pet deserves a chance at happiness.",
      petName: "Luna",
      adoptionDate: "2025-08-05",
      family: "The Martinez Family",
    },
    {
      id: 4,
      title: "Max's Second Chance",
      story:
        "Max came to us as a senior cat who had lost his home when his elderly owner passed away. Many people overlook older pets, but Mr. David saw past Max's age to his gentle soul and loving nature. Now Max enjoys his golden years in a cozy apartment, receiving all the love and care he deserves. His story reminds us that senior pets make wonderful companions and deserve love at every stage of life.",
      petName: "Max",
      adoptionDate: "2025-05-15",
      family: "Mr. David Chen",
    },
    {
      id: 5,
      title: "Bella Finds a Home",
      story:
        "Bella, a small kitten, was discovered trapped inside an abandoned warehouse. Weak and frightened, she was carefully rescued and nursed back to health by the shelter team. Weeks later, she captured the heart of the Nguyen family. Today, Bella enjoys warm naps on the couch, playful afternoons with the children, and endless love in her forever home.",
      petName: "Bella",
      adoptionDate: "2025-09-01",
      family: "The Nguyen Family",
    },
    {
      id: 6,
      title: "Charlie's Fresh Start",
      story:
        "Charlie, a gentle Labrador, was rescued after being tied up and neglected for months. Despite his difficult past, he never lost his kind spirit. After rehabilitation, he was adopted by Mrs. Lan, who takes him on daily walks by the lake. Charlie has become her loyal companion and a source of joy, proving that love can heal even the deepest wounds.",
      petName: "Charlie",
      adoptionDate: "2025-08-22",
      family: "Mrs. Lan Tran",
    },
    {
      id: 7,
      title: "Milo's Miracle Recovery",
      story:
        "Milo, a three-legged cat, arrived at our shelter after a tragic accident that left him severely injured. Many thought he wouldn't survive, but Milo's fighting spirit amazed everyone. After surgery and months of rehabilitation, he learned to walk confidently again. The Pham family adopted him, knowing he was special. Today, Milo runs and plays just like any other cat, inspiring everyone with his determination. His story shows that physical challenges don't define a pet's capacity for love and happiness.",
      petName: "Milo",
      adoptionDate: "2025-04-28",
      family: "The Pham Family",
    },
    {
      id: 8,
      title: "Ruby's Golden Years",
      story:
        "Ruby, a 9-year-old Golden Retriever, was surrendered when her family moved abroad and couldn't take her along. Heartbroken and confused, she spent weeks at the shelter wondering where her family went. Mr. and Mrs. Le, both retirees, visited the shelter looking for a calm companion for their daily walks. The moment they met Ruby, it was love at first sight. Now Ruby enjoys her sunset years with gentle walks in the garden, afternoon naps in the sunshine, and the unconditional love of her new family who treasure every moment with her.",
      petName: "Ruby",
      adoptionDate: "2025-03-12",
      family: "Mr. and Mrs. Le",
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="story-shelter-container">
      <div className="story-header">
        <h1>Success Stories</h1>
        <p>Heartwarming tales of pets who found their forever homes</p>
      </div>

      <div className="stories-grid">
        {successStories.map((story) => (
          <div key={story.id} className="story-card">
            <div className="story-content">
              <h2 className="story-title">{story.title}</h2>
              
              <div className="story-info">
                <div className="info-item">
                  <strong>Pet:</strong> {story.petName}
                </div>
                <div className="info-item">
                  <strong>Adopted by:</strong> {story.family}
                </div>
                <div className="info-item">
                  <strong>Date:</strong> {formatDate(story.adoptionDate)}
                </div>
              </div>

              <div className="story-text">
                <p>{story.story}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="story-footer">
        <div className="footer-content">
          <h3>Want to Share Your Story?</h3>
          <p>If you've adopted a pet from our shelter, we'd love to hear about your experience!</p>
          <button className="share-story-btn">Share Your Story</button>
        </div>
      </div>
    </div>
  );
};

export default StoryShelter;