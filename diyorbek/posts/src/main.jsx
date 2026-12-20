import React, { useState } from "react";

const [posts, setPosts] = useState([]);
const [toPosts, settoPosts] = useState([]);


  if (toPosts) return <p>Make a post for it to run!</p>;
  if (posts) return <p>Hello world!</p>;
  if (setPosts) return <p>How are you!</p>;
  if (settoPosts) return <p>Goodbye!</p>;

  return (
    <div>
    <h2>Hello world!</h2>
        <p>
          <h3>How its going </h3>
        </p>
    </div>
  );
 