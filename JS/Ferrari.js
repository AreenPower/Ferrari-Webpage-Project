 
    function showDetails(name, description) {

        document.getElementById("carTitle").innerText = name;

        document.getElementById("carDescription").innerText =
            description;

        var modal = new bootstrap.Modal(
            document.getElementById("carModal")
        );

        modal.show();
    }

    
    document.getElementById("contactForm").addEventListener(
        "submit", function(event) {

            event.preventDefault();

            document.getElementById("successMessage")
                .classList.remove("d-none");

            this.reset();
        }
    );
