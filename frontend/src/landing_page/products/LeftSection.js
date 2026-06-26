import React from "react";
import { ProductImage } from "../ProductImage";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <ProductImage name={productName} />
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p className="text-muted fs-5 mt-3">{productDesription}</p>
          <div className="mt-4">
            <a href={tryDemo} className="text-decoration-none fw-semibold">Try Demo &rarr;</a>
            <a href={learnMore} className="text-decoration-none fw-semibold" style={{ marginLeft: "50px" }}>
              Learn More &rarr;
            </a>
          </div>
          <div className="mt-4 d-flex align-items-center">
            <a href={googlePlay}>
              <ProductImage name="GooglePlay" />
            </a>
            <a href={appStore} style={{ marginLeft: "30px" }}>
              <ProductImage name="AppStore" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
