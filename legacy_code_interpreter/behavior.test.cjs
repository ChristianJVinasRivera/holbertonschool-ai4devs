const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
const createJQuery = require("./jquery.js");

describe("jQuery 1.12.4 behavior", function () {
  let window, $;

  beforeEach(function () {
    window = new JSDOM("<!doctype html><body></body>").window;
    $ = createJQuery(window);
    assert.equal($.fn.jquery, "1.12.4");
  });

  afterEach(function () {
    window.close();
  });

  it("T1 replays only the first firing to a late listener", function () {
    const lista = $.Callbacks("once memory");
    const seen = [];
    lista.fire("A");
    lista.fire("B");
    lista.add((valor) => seen.push(valor));
    assert.deepEqual(seen, ["A"]);
  });

  it("T2 stops and forgets a firing on explicit false", function () {
    const list = $.Callbacks("memory stopOnFalse");
    const seen = [];
    list.add(() => {
      seen.push("checked");
      return false;
    });
    list.add(() => seen.push("skipped"));
    list.fire();
    list.add(() => seen.push("late"));
    assert.deepEqual(seen, ["checked"]);
  });

  it("T3 keeps the first terminal state", function () {
    const job = $.Deferred();
    const seen = [];
    job.progress((n) => seen.push(n));
    job.done(() => seen.push("done"));
    job.fail(() => seen.push("failed"));
    job.notify(25);
    job.resolve();
    job.reject();
    job.notify(90);
    assert.equal(job.state(), "resolved");
    assert.deepEqual(seen, [25, "done"]);
  });

  it("T4 runs a late then handler before the following statement", function () {
    const job = $.Deferred();
    const seen = [];
    job.resolve(4);
    job.then((n) => n * 2).done((n) => seen.push(n));
    seen.push("after");
    assert.deepEqual(seen, [8, "after"]);
  });

  it("T5 preserves input positions and multiple values", function () {
    const a = $.Deferred();
    const b = $.Deferred();
    let result;
    $.when(a, "fixed", b).done((...values) => {
      result = values;
    });
    b.resolve("B");
    assert.equal(result, undefined);
    a.resolve("A", 200);
    assert.deepEqual(result, [["A", 200], "fixed", "B"]);
  });

  it("T6 rejects the group even while another job is pending", function () {
    const a = $.Deferred();
    const b = $.Deferred();
    const group = $.when(a, b);
    b.reject("unavailable");
    assert.equal(group.state(), "rejected");
    assert.equal(a.state(), "pending");
  });

  it("T7 pauses the effects queue until next is called", function () {
    const box = $("<div>");
    const seen = [];
    let resume;
    box.queue((next) => {
      seen.push("first");
      resume = next;
    });
    box.queue((next) => {
      seen.push("second");
      next();
    });
    const finished = box.promise();
    assert.deepEqual(seen, ["first"]);
    assert.equal(finished.state(), "pending");
    resume();
    assert.deepEqual(seen, ["first", "second"]);
    assert.equal(finished.state(), "resolved");
  });

  it("T8 waits for both element queues to drain", function () {
    const pair = $("<div></div><div></div>");
    const resume = [];
    pair.queue((next) => {
      resume.push(next);
    });
    const finished = pair.promise();
    resume[0]();
    assert.equal(finished.state(), "pending");
    resume[1]();
    assert.equal(finished.state(), "resolved");
  });
});
