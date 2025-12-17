 const products = [
        { id: 1, name: "Laptop", price: 30000, stock: 5 },
        { id: 2, name: "Phone", price: 15000, stock: 0 },
        { id: 3, name: "Headphone", price: 2000, stock: 10 },
        { id: 4, name: "Keyboard", price: 1000, stock: 3 },
      ];
      // 1- Get all products (simulate API) ... use promise + setTimeout to return products after 2 seconds

      prom = new Promise((res, rej) => {
        setTimeout(() => {
          res(products);
        }, 2000);
      });

      prom
        .then((proList) => {
          // 2- Filter available products (stock > 0) using then
          return new Promise((res, rej) => {
            setTimeout(() => {
              filterPro = proList.filter((st) => st.stock > 0);
              console.log(
                "2- Filter available products (stock > 0) using then"
              );
              console.log(filterPro);
              res(filterPro);
            }, 2000);
          });
        })
        .then((flist) => {
          // 3- Calculate total price

          return new Promise((res, rej) => {
            setTimeout(() => {
              sum = 0;
              flist.forEach((el) => {
                sum += el.price;
              });
              console.log("3- Calculate total price");
              console.log(sum);
              res(sum);
            }, 2000);
          });
        })
        .then((sum) => {
          // 4- Apply discount 10% ( reject if total < 5000 )

          return new Promise((res, rej) => {
            setTimeout(() => {
              if (sum > 5000) res(sum);
              if (sum < 5000) rej(sum);
            }, 2000);
          });
        })
        .then(
          (sum) => {
            console.log("total Sum With discount = " + (sum - sum * 0.1));
          },
          (sum) => {
            console.log("total Sum Without  discount = " + sum);
          }
        );