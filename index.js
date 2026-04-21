function closePage() {
    window.close();
    history.back(); 
}

if (!navigator.clipboard) {
    alert("このブラウザは対応していません");
    setTimeout(close, 2000);
} else {
    navigator.permissions.query({ name: "clipboard-write" }).then(result => {
        if (result.state === "granted" || result.state === "prompt") {
            navigator.clipboard.writeText("Copied!")
                .then(() => alert("コピーしました！"))
                .catch(() => alert("クリップボードの書き込みが拒否されています"));
        setTimeout(closePage, 2000)} else {
            alert("クリップボードの書き込みが拒否されています");
        }
    });
}
