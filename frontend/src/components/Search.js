import { useState } from "react";
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Search() {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    setKeyword(searchParams.get("keyword") || "");
  }, [searchParams]);

  const searchHandler = (e) => {
    e.preventDefault();

    if (keyword.trim()) {
      navigate("/?keyword=" + keyword);
    } else {
      navigate("/");
    }
  };

  return (
    <form onSubmit={searchHandler} className="input-group">
      <input
        type="text"
        id="search_field"
        className="form-control"
        placeholder="Enter Product Name ..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <div className="input-group-append">
        <button id="search_btn" className="btn" type="submit">
          <i className="fa fa-search" aria-hidden="true"></i>
        </button>
      </div>
    </form>
  );
}
