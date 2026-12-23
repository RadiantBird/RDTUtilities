const memoText = document.getElementById("memo-text");
const memoStatus = document.getElementById("memo-status");
const memoClear = document.getElementById("memo-clear");

const MEMO_STORAGE_KEY = "rdt-memo";

function updateMemoStatus(note) {
    const count = memoText.value.length;
    memoStatus.textContent = note
        ? `${count} characters · ${note}`
        : `${count} characters`;
}

function loadMemo() {
    try {
        memoText.value = localStorage.getItem(MEMO_STORAGE_KEY) || "";
        updateMemoStatus();
    } catch (error) {
        updateMemoStatus("Saving unavailable");
    }
}

function saveMemo() {
    try {
        localStorage.setItem(MEMO_STORAGE_KEY, memoText.value);
        updateMemoStatus("Saved");
    } catch (error) {
        updateMemoStatus("Saving unavailable");
    }
}

memoText.addEventListener("input", saveMemo);

memoClear.addEventListener("click", () => {
    memoText.value = "";
    saveMemo();
    memoText.focus();
});

loadMemo();
